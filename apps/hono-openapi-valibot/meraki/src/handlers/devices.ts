import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    name: v.pipe(v.string(), v.description('Name of the device')),
                    lat: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Latitude of the device'),
                    ),
                    lng: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Longitude of the device'),
                    ),
                    address: v.pipe(v.string(), v.description('Physical address of the device')),
                    notes: v.pipe(
                      v.string(),
                      v.description('Notes for the device, limited to 255 characters'),
                    ),
                    tags: v.pipe(
                      v.array(v.string()),
                      v.description('List of tags assigned to the device'),
                    ),
                    networkId: v.pipe(
                      v.string(),
                      v.description('ID of the network the device belongs to'),
                    ),
                    serial: v.pipe(v.string(), v.description('Serial number of the device')),
                    model: v.pipe(v.string(), v.description('Model of the device')),
                    mac: v.pipe(v.string(), v.description('MAC address of the device')),
                    lanIp: v.pipe(v.string(), v.description('LAN IP address of the device')),
                    firmware: v.pipe(v.string(), v.description('Firmware version of the device')),
                    floorPlanId: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The floor plan to associate to this device. null disassociates the device from the floorplan.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description('URL link to the device in the Meraki Dashboard'),
                    ),
                    details: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            name: v.pipe(v.string(), v.description('Additional property name')),
                            value: v.pipe(v.string(), v.description('Additional property value')),
                          }),
                        ),
                      ),
                      v.description('Additional device information'),
                    ),
                    beaconIdParams: v.pipe(
                      v.partial(
                        v.object({
                          uuid: v.pipe(
                            v.string(),
                            v.description('The UUID to be used in the beacon identifier'),
                          ),
                          major: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The major number to be used in the beacon identifier'),
                          ),
                          minor: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The minor number to be used in the beacon identifier'),
                          ),
                        }),
                      ),
                      v.description(
                        'Beacon Id parameters with an identifier and major and minor versions',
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    name: v.pipe(v.string(), v.description('Name of the device')),
                    lat: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Latitude of the device'),
                    ),
                    lng: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Longitude of the device'),
                    ),
                    address: v.pipe(v.string(), v.description('Physical address of the device')),
                    notes: v.pipe(
                      v.string(),
                      v.description('Notes for the device, limited to 255 characters'),
                    ),
                    tags: v.pipe(
                      v.array(v.string()),
                      v.description('List of tags assigned to the device'),
                    ),
                    networkId: v.pipe(
                      v.string(),
                      v.description('ID of the network the device belongs to'),
                    ),
                    serial: v.pipe(v.string(), v.description('Serial number of the device')),
                    model: v.pipe(v.string(), v.description('Model of the device')),
                    mac: v.pipe(v.string(), v.description('MAC address of the device')),
                    lanIp: v.pipe(v.string(), v.description('LAN IP address of the device')),
                    firmware: v.pipe(v.string(), v.description('Firmware version of the device')),
                    floorPlanId: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The floor plan to associate to this device. null disassociates the device from the floorplan.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description('URL link to the device in the Meraki Dashboard'),
                    ),
                    details: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            name: v.pipe(v.string(), v.description('Additional property name')),
                            value: v.pipe(v.string(), v.description('Additional property value')),
                          }),
                        ),
                      ),
                      v.description('Additional device information'),
                    ),
                    beaconIdParams: v.pipe(
                      v.partial(
                        v.object({
                          uuid: v.pipe(
                            v.string(),
                            v.description('The UUID to be used in the beacon identifier'),
                          ),
                          major: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The major number to be used in the beacon identifier'),
                          ),
                          minor: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The minor number to be used in the beacon identifier'),
                          ),
                        }),
                      ),
                      v.description(
                        'Beacon Id parameters with an identifier and major and minor versions',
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return the DHCP subnet information for an appliance',
      operationId: 'getDeviceApplianceDhcpSubnets',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.array(
                  v.partial(
                    v.object({
                      subnet: v.pipe(v.string(), v.description('Subnet')),
                      vlanId: v.pipe(v.pipe(v.number(), v.integer()), v.description('VLAN ID')),
                      usedCount: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Count of used IP addresses in subnet'),
                      ),
                      freeCount: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Count of free IP addresses in subnet'),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    number: v.pipe(
                      v.string(),
                      v.description("A port's identifier as labeled on the device"),
                    ),
                    interface: v.pipe(
                      v.partial(
                        v.object({
                          name: v.pipe(
                            v.string(),
                            v.description('The full interface identifier for this port'),
                          ),
                          slot: v.pipe(
                            v.nullable(v.pipe(v.number(), v.integer())),
                            v.description('The slot for this port'),
                          ),
                          subslot: v.pipe(
                            v.nullable(v.pipe(v.number(), v.integer())),
                            v.description('The subslot for this port'),
                          ),
                          number: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The leaf interface number for this port'),
                          ),
                        }),
                      ),
                      v.description('The structured interface identifier for this port'),
                    ),
                    enabled: v.pipe(
                      v.boolean(),
                      v.description('Indicates whether the port is enabled'),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('The name of the interface the port is mapped to'),
                    ),
                    personality: v.pipe(
                      v.partial(
                        v.object({
                          mode: v.pipe(
                            v.picklist(['lan', 'wan']),
                            v.description(
                              "The type of interface, 'wan' or 'lan', the port is configured as",
                            ),
                          ),
                          isFlexible: v.pipe(
                            v.boolean(),
                            v.description(
                              'Indicates whether the port interface type can convert between WAN and LAN',
                            ),
                          ),
                          layer: v.pipe(
                            v.partial(
                              v.object({
                                mode: v.pipe(
                                  v.union([v.literal(2), v.literal(3)]),
                                  v.description('The layer at which the port operates'),
                                ),
                                isFlexible: v.pipe(
                                  v.boolean(),
                                  v.description('Whether the layer mode is mutable'),
                                ),
                              }),
                            ),
                            v.description("Describes the port's layer configurability"),
                          ),
                        }),
                      ),
                      v.description("Describes the port's configurability"),
                    ),
                    uplink: v.pipe(
                      v.partial(
                        v.object({
                          type: v.pipe(
                            v.picklist(['cellular', 'ethernet']),
                            v.description('Describes the uplink device'),
                          ),
                          primary: v.pipe(
                            v.boolean(),
                            v.description(
                              "Indicates whether the uplink has the highest priority among the device's WAN ports",
                            ),
                          ),
                        }),
                      ),
                      v.description("The port's settings when in WAN mode"),
                    ),
                    downlink: v.pipe(
                      v.partial(
                        v.object({
                          mode: v.pipe(
                            v.string(),
                            v.description(
                              "Indicates whether the port is in 'trunk' or 'access' mode",
                            ),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: "Update configurations for an appliance's specified port",
      operationId: 'updateDeviceApplianceInterfacesPort',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    number: v.pipe(
                      v.string(),
                      v.description("A port's identifier as labeled on the device"),
                    ),
                    interface: v.pipe(
                      v.partial(
                        v.object({
                          name: v.pipe(
                            v.string(),
                            v.description('The full interface identifier for this port'),
                          ),
                          slot: v.pipe(
                            v.nullable(v.pipe(v.number(), v.integer())),
                            v.description('The slot for this port'),
                          ),
                          subslot: v.pipe(
                            v.nullable(v.pipe(v.number(), v.integer())),
                            v.description('The subslot for this port'),
                          ),
                          number: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The leaf interface number for this port'),
                          ),
                        }),
                      ),
                      v.description('The structured interface identifier for this port'),
                    ),
                    enabled: v.pipe(
                      v.boolean(),
                      v.description('Indicates whether the port is enabled'),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description('The name of the interface the port is mapped to'),
                    ),
                    personality: v.pipe(
                      v.partial(
                        v.object({
                          mode: v.pipe(
                            v.picklist(['lan', 'wan']),
                            v.description(
                              "The type of interface, 'wan' or 'lan', the port is configured as",
                            ),
                          ),
                          isFlexible: v.pipe(
                            v.boolean(),
                            v.description(
                              'Indicates whether the port interface type can convert between WAN and LAN',
                            ),
                          ),
                          layer: v.pipe(
                            v.partial(
                              v.object({
                                mode: v.pipe(
                                  v.union([v.literal(2), v.literal(3)]),
                                  v.description('The layer at which the port operates'),
                                ),
                                isFlexible: v.pipe(
                                  v.boolean(),
                                  v.description('Whether the layer mode is mutable'),
                                ),
                              }),
                            ),
                            v.description("Describes the port's layer configurability"),
                          ),
                        }),
                      ),
                      v.description("Describes the port's configurability"),
                    ),
                    uplink: v.pipe(
                      v.partial(
                        v.object({
                          type: v.pipe(
                            v.picklist(['cellular', 'ethernet']),
                            v.description('Describes the uplink device'),
                          ),
                          primary: v.pipe(
                            v.boolean(),
                            v.description(
                              "Indicates whether the uplink has the highest priority among the device's WAN ports",
                            ),
                          ),
                        }),
                      ),
                      v.description("The port's settings when in WAN mode"),
                    ),
                    downlink: v.pipe(
                      v.partial(
                        v.object({
                          mode: v.pipe(
                            v.string(),
                            v.description(
                              "Indicates whether the port is in 'trunk' or 'access' mode",
                            ),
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
    validator('param', v.object({ serial: v.string(), number: v.string() })),
    validator(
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
                v.partial(
                  v.object({
                    perfScore: v.pipe(
                      v.pipe(
                        v.number(),
                        v.minValue(-3.4028234663852886e38),
                        v.maxValue(3.4028234663852886e38),
                      ),
                      v.description('Utilization for the device'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return current delegated IPv6 prefixes on an appliance.',
      operationId: 'getDeviceAppliancePrefixesDelegated',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.array(
                  v.object({
                    origin: v.optional(
                      v.pipe(
                        v.object({
                          interface: v.pipe(
                            v.string(),
                            v.description('Uplink interface for this delegated prefix.'),
                          ),
                        }),
                        v.description('Origin details for the delegated prefix.'),
                      ),
                    ),
                    prefix: v.pipe(
                      v.string(),
                      v.description('Delegated IPv6 prefix in CIDR notation.'),
                    ),
                    counts: v.optional(
                      v.pipe(
                        v.object({
                          assigned: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of assigned VLAN prefixes.'),
                          ),
                          available: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of available VLAN prefixes.'),
                          ),
                        }),
                        v.description('Usage counters for the delegated prefix.'),
                      ),
                    ),
                    method: v.pipe(
                      v.picklist(['auto', 'manual']),
                      v.description('Delegation method.'),
                    ),
                    staticDelegatedPrefixId: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('Static delegated prefix id. Present when method is manual.'),
                      ),
                    ),
                    description: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('Description for a manual delegated prefix.'),
                      ),
                    ),
                    isPreferred: v.pipe(
                      v.boolean(),
                      v.description('Whether this delegated prefix is preferred.'),
                    ),
                    expiresAt: v.optional(
                      v.pipe(
                        v.nullable(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                        ),
                        v.description('Expiration time of the delegated prefix.'),
                      ),
                    ),
                  }),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.array(
                  v.object({
                    vlan: v.optional(
                      v.pipe(
                        v.object({
                          id: v.pipe(v.pipe(v.number(), v.integer()), v.description('VLAN id.')),
                          name: v.pipe(v.string(), v.description('VLAN name.')),
                        }),
                        v.description('VLAN details for the prefix assignment.'),
                      ),
                    ),
                    origin: v.optional(
                      v.pipe(
                        v.object({
                          interface: v.pipe(v.string(), v.description('Uplink interface origin.')),
                          prefix: v.optional(
                            v.pipe(
                              v.nullable(v.string()),
                              v.description('Delegated origin prefix.'),
                            ),
                          ),
                        }),
                        v.description('Delegated prefix origin for this VLAN assignment.'),
                      ),
                    ),
                    status: v.pipe(
                      v.picklist(['Active', 'Expiring soon', 'Not assigned']),
                      v.description('Current assignment status.'),
                    ),
                    ipv6: v.optional(
                      v.pipe(
                        v.object({
                          prefix: v.optional(
                            v.pipe(
                              v.nullable(v.string()),
                              v.description('Assigned IPv6 subnet prefix.'),
                            ),
                          ),
                          address: v.pipe(
                            v.string(),
                            v.description('IPv6 address assigned to the MX on the VLAN.'),
                          ),
                          linkLocal: v.optional(
                            v.pipe(
                              v.partial(
                                v.object({
                                  address: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Link-local address.'),
                                  ),
                                }),
                              ),
                              v.description('IPv6 link-local address.'),
                            ),
                          ),
                          solicitedNodeMulticast: v.optional(
                            v.pipe(
                              v.partial(
                                v.object({
                                  address: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Solicited-node multicast address.'),
                                  ),
                                }),
                              ),
                              v.description('IPv6 solicited-node multicast address.'),
                            ),
                          ),
                        }),
                        v.description('IPv6 assignment details for the VLAN.'),
                      ),
                    ),
                  }),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    serial: v.pipe(v.string(), v.description('The device serial')),
                    rfProfileId: v.pipe(v.string(), v.description('RF Profile ID')),
                    twoFourGhzSettings: v.pipe(
                      v.partial(
                        v.object({
                          channel: v.pipe(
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
                            v.description('Manual channel for 2.4 GHz'),
                          ),
                          targetPower: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Manual target power for 2.4 GHz'),
                          ),
                        }),
                      ),
                      v.description('Manual radio settings for 2.4 GHz'),
                    ),
                    fiveGhzSettings: v.pipe(
                      v.partial(
                        v.object({
                          channel: v.pipe(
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
                            v.description('Manual channel for 5 GHz'),
                          ),
                          channelWidth: v.pipe(
                            v.union([
                              v.literal(0),
                              v.literal(20),
                              v.literal(40),
                              v.literal(80),
                              v.literal(160),
                            ]),
                            v.description('Manual channel width for 5 GHz'),
                          ),
                          targetPower: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Manual target power for 5 GHz'),
                          ),
                        }),
                      ),
                      v.description('Manual radio settings for 5 GHz'),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    serial: v.pipe(v.string(), v.description('The device serial')),
                    rfProfileId: v.pipe(v.string(), v.description('RF Profile ID')),
                    twoFourGhzSettings: v.pipe(
                      v.partial(
                        v.object({
                          channel: v.pipe(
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
                            v.description('Manual channel for 2.4 GHz'),
                          ),
                          targetPower: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Manual target power for 2.4 GHz'),
                          ),
                        }),
                      ),
                      v.description('Manual radio settings for 2.4 GHz'),
                    ),
                    fiveGhzSettings: v.pipe(
                      v.partial(
                        v.object({
                          channel: v.pipe(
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
                            v.description('Manual channel for 5 GHz'),
                          ),
                          channelWidth: v.pipe(
                            v.union([
                              v.literal(0),
                              v.literal(20),
                              v.literal(40),
                              v.literal(80),
                              v.literal(160),
                            ]),
                            v.description('Manual channel width for 5 GHz'),
                          ),
                          targetPower: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Manual target power for 5 GHz'),
                          ),
                        }),
                      ),
                      v.description('Manual radio settings for 5 GHz'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return the uplink settings for a secure router or security appliance',
      operationId: 'getDeviceApplianceUplinksSettings',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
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
                                          v.description(
                                            'The ID of the VLAN to use for VLAN tagging.',
                                          ),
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
                                                v.description(
                                                  'Gateway IP address when in static mode.',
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
                                                v.description(
                                                  'The nameserver settings for this SVI.',
                                                ),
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
                                                v.description(
                                                  'The nameserver settings for this SVI.',
                                                ),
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
                                                v.description(
                                                  'Whether PPPoE authentication is enabled.',
                                                ),
                                              ),
                                              username: v.pipe(
                                                v.string(),
                                                v.description('Username for PPPoE authentication.'),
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
                                                v.string(),
                                                v.description(
                                                  'Username for IPoE transition authentication.',
                                                ),
                                              ),
                                            }),
                                          ),
                                          v.description(
                                            'Settings for IPoE transition Authentication.',
                                          ),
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
                                          v.description(
                                            'IPv4 specific settings for the IPoE transition.',
                                          ),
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
                                          v.description(
                                            'IPv6 specific settings for the IPoE transition.',
                                          ),
                                        ),
                                        isp: v.pipe(
                                          v.partial(
                                            v.object({
                                              name: v.pipe(
                                                v.string(),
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
                                                      v.nullable(
                                                        v.picklist(['DHCPv6', 'HTTPS', 'manual']),
                                                      ),
                                                      v.description('How MAP rules are obtained.'),
                                                    ),
                                                    entries: v.pipe(
                                                      v.pipe(
                                                        v.array(
                                                          v.partial(
                                                            v.object({
                                                              ipv6: v.pipe(
                                                                v.partial(
                                                                  v.object({
                                                                    prefix: v.pipe(
                                                                      v.partial(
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
                                                                      ),
                                                                      v.description(
                                                                        'IPv6 prefix used by the MAP rule.',
                                                                      ),
                                                                    ),
                                                                  }),
                                                                ),
                                                                v.description(
                                                                  'IPv6 settings used by the MAP rule.',
                                                                ),
                                                              ),
                                                              ipv4: v.pipe(
                                                                v.partial(
                                                                  v.object({
                                                                    prefix: v.pipe(
                                                                      v.partial(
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
                                                                      ),
                                                                      v.description(
                                                                        'IPv4 prefix used by the MAP rule.',
                                                                      ),
                                                                    ),
                                                                  }),
                                                                ),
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
                                                                v.description(
                                                                  'PSID offset (0-15).',
                                                                ),
                                                              ),
                                                            }),
                                                          ),
                                                        ),
                                                        v.maxLength(1),
                                                      ),
                                                      v.description('Manual MAP rules.'),
                                                    ),
                                                  }),
                                                ),
                                                v.description(
                                                  'MAP rule source and manual rule entries.',
                                                ),
                                              ),
                                              draft: v.pipe(
                                                v.partial(
                                                  v.object({
                                                    enabled: v.pipe(
                                                      v.nullable(v.boolean()),
                                                      v.description(
                                                        'Whether MAP-E draft mode is enabled.',
                                                      ),
                                                    ),
                                                  }),
                                                ),
                                                v.description('MAP-E draft mode.'),
                                              ),
                                            }),
                                          ),
                                          v.description(
                                            'MAP-E/MAP-T settings for the IPoE transition.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'Configuration options for IPoE transition IPv4 to IPv6.',
                                    ),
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
                                          v.description(
                                            'The ID of the VLAN to use for VLAN tagging.',
                                          ),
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
                                                v.description(
                                                  'Gateway IP address when in static mode.',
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
                                                v.description(
                                                  'The nameserver settings for this SVI.',
                                                ),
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
                                                v.description(
                                                  'The nameserver settings for this SVI.',
                                                ),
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
                                                v.description(
                                                  'Whether PPPoE authentication is enabled.',
                                                ),
                                              ),
                                              username: v.pipe(
                                                v.string(),
                                                v.description('Username for PPPoE authentication.'),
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
                                                v.string(),
                                                v.description(
                                                  'Username for IPoE transition authentication.',
                                                ),
                                              ),
                                            }),
                                          ),
                                          v.description(
                                            'Settings for IPoE transition Authentication.',
                                          ),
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
                                          v.description(
                                            'IPv4 specific settings for the IPoE transition.',
                                          ),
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
                                          v.description(
                                            'IPv6 specific settings for the IPoE transition.',
                                          ),
                                        ),
                                        isp: v.pipe(
                                          v.partial(
                                            v.object({
                                              name: v.pipe(
                                                v.string(),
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
                                                      v.nullable(
                                                        v.picklist(['DHCPv6', 'HTTPS', 'manual']),
                                                      ),
                                                      v.description('How MAP rules are obtained.'),
                                                    ),
                                                    entries: v.pipe(
                                                      v.pipe(
                                                        v.array(
                                                          v.partial(
                                                            v.object({
                                                              ipv6: v.pipe(
                                                                v.partial(
                                                                  v.object({
                                                                    prefix: v.pipe(
                                                                      v.partial(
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
                                                                      ),
                                                                      v.description(
                                                                        'IPv6 prefix used by the MAP rule.',
                                                                      ),
                                                                    ),
                                                                  }),
                                                                ),
                                                                v.description(
                                                                  'IPv6 settings used by the MAP rule.',
                                                                ),
                                                              ),
                                                              ipv4: v.pipe(
                                                                v.partial(
                                                                  v.object({
                                                                    prefix: v.pipe(
                                                                      v.partial(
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
                                                                      ),
                                                                      v.description(
                                                                        'IPv4 prefix used by the MAP rule.',
                                                                      ),
                                                                    ),
                                                                  }),
                                                                ),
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
                                                                v.description(
                                                                  'PSID offset (0-15).',
                                                                ),
                                                              ),
                                                            }),
                                                          ),
                                                        ),
                                                        v.maxLength(1),
                                                      ),
                                                      v.description('Manual MAP rules.'),
                                                    ),
                                                  }),
                                                ),
                                                v.description(
                                                  'MAP rule source and manual rule entries.',
                                                ),
                                              ),
                                              draft: v.pipe(
                                                v.partial(
                                                  v.object({
                                                    enabled: v.pipe(
                                                      v.nullable(v.boolean()),
                                                      v.description(
                                                        'Whether MAP-E draft mode is enabled.',
                                                      ),
                                                    ),
                                                  }),
                                                ),
                                                v.description('MAP-E draft mode.'),
                                              ),
                                            }),
                                          ),
                                          v.description(
                                            'MAP-E/MAP-T settings for the IPoE transition.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'Configuration options for IPoE transition IPv4 to IPv6.',
                                    ),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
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
                                          v.description(
                                            'The ID of the VLAN to use for VLAN tagging.',
                                          ),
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
                                                v.description(
                                                  'Gateway IP address when in static mode.',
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
                                                v.description(
                                                  'The nameserver settings for this SVI.',
                                                ),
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
                                                v.description(
                                                  'The nameserver settings for this SVI.',
                                                ),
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
                                                v.description(
                                                  'Whether PPPoE authentication is enabled.',
                                                ),
                                              ),
                                              username: v.pipe(
                                                v.string(),
                                                v.description('Username for PPPoE authentication.'),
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
                                                v.string(),
                                                v.description(
                                                  'Username for IPoE transition authentication.',
                                                ),
                                              ),
                                            }),
                                          ),
                                          v.description(
                                            'Settings for IPoE transition Authentication.',
                                          ),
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
                                          v.description(
                                            'IPv4 specific settings for the IPoE transition.',
                                          ),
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
                                          v.description(
                                            'IPv6 specific settings for the IPoE transition.',
                                          ),
                                        ),
                                        isp: v.pipe(
                                          v.partial(
                                            v.object({
                                              name: v.pipe(
                                                v.string(),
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
                                                      v.nullable(
                                                        v.picklist(['DHCPv6', 'HTTPS', 'manual']),
                                                      ),
                                                      v.description('How MAP rules are obtained.'),
                                                    ),
                                                    entries: v.pipe(
                                                      v.pipe(
                                                        v.array(
                                                          v.partial(
                                                            v.object({
                                                              ipv6: v.pipe(
                                                                v.partial(
                                                                  v.object({
                                                                    prefix: v.pipe(
                                                                      v.partial(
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
                                                                      ),
                                                                      v.description(
                                                                        'IPv6 prefix used by the MAP rule.',
                                                                      ),
                                                                    ),
                                                                  }),
                                                                ),
                                                                v.description(
                                                                  'IPv6 settings used by the MAP rule.',
                                                                ),
                                                              ),
                                                              ipv4: v.pipe(
                                                                v.partial(
                                                                  v.object({
                                                                    prefix: v.pipe(
                                                                      v.partial(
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
                                                                      ),
                                                                      v.description(
                                                                        'IPv4 prefix used by the MAP rule.',
                                                                      ),
                                                                    ),
                                                                  }),
                                                                ),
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
                                                                v.description(
                                                                  'PSID offset (0-15).',
                                                                ),
                                                              ),
                                                            }),
                                                          ),
                                                        ),
                                                        v.maxLength(1),
                                                      ),
                                                      v.description('Manual MAP rules.'),
                                                    ),
                                                  }),
                                                ),
                                                v.description(
                                                  'MAP rule source and manual rule entries.',
                                                ),
                                              ),
                                              draft: v.pipe(
                                                v.partial(
                                                  v.object({
                                                    enabled: v.pipe(
                                                      v.nullable(v.boolean()),
                                                      v.description(
                                                        'Whether MAP-E draft mode is enabled.',
                                                      ),
                                                    ),
                                                  }),
                                                ),
                                                v.description('MAP-E draft mode.'),
                                              ),
                                            }),
                                          ),
                                          v.description(
                                            'MAP-E/MAP-T settings for the IPoE transition.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'Configuration options for IPoE transition IPv4 to IPv6.',
                                    ),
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
                                          v.description(
                                            'The ID of the VLAN to use for VLAN tagging.',
                                          ),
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
                                                v.description(
                                                  'Gateway IP address when in static mode.',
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
                                                v.description(
                                                  'The nameserver settings for this SVI.',
                                                ),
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
                                                v.description(
                                                  'The nameserver settings for this SVI.',
                                                ),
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
                                                v.description(
                                                  'Whether PPPoE authentication is enabled.',
                                                ),
                                              ),
                                              username: v.pipe(
                                                v.string(),
                                                v.description('Username for PPPoE authentication.'),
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
                                                v.string(),
                                                v.description(
                                                  'Username for IPoE transition authentication.',
                                                ),
                                              ),
                                            }),
                                          ),
                                          v.description(
                                            'Settings for IPoE transition Authentication.',
                                          ),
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
                                          v.description(
                                            'IPv4 specific settings for the IPoE transition.',
                                          ),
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
                                          v.description(
                                            'IPv6 specific settings for the IPoE transition.',
                                          ),
                                        ),
                                        isp: v.pipe(
                                          v.partial(
                                            v.object({
                                              name: v.pipe(
                                                v.string(),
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
                                                      v.nullable(
                                                        v.picklist(['DHCPv6', 'HTTPS', 'manual']),
                                                      ),
                                                      v.description('How MAP rules are obtained.'),
                                                    ),
                                                    entries: v.pipe(
                                                      v.pipe(
                                                        v.array(
                                                          v.partial(
                                                            v.object({
                                                              ipv6: v.pipe(
                                                                v.partial(
                                                                  v.object({
                                                                    prefix: v.pipe(
                                                                      v.partial(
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
                                                                      ),
                                                                      v.description(
                                                                        'IPv6 prefix used by the MAP rule.',
                                                                      ),
                                                                    ),
                                                                  }),
                                                                ),
                                                                v.description(
                                                                  'IPv6 settings used by the MAP rule.',
                                                                ),
                                                              ),
                                                              ipv4: v.pipe(
                                                                v.partial(
                                                                  v.object({
                                                                    prefix: v.pipe(
                                                                      v.partial(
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
                                                                      ),
                                                                      v.description(
                                                                        'IPv4 prefix used by the MAP rule.',
                                                                      ),
                                                                    ),
                                                                  }),
                                                                ),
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
                                                                v.description(
                                                                  'PSID offset (0-15).',
                                                                ),
                                                              ),
                                                            }),
                                                          ),
                                                        ),
                                                        v.maxLength(1),
                                                      ),
                                                      v.description('Manual MAP rules.'),
                                                    ),
                                                  }),
                                                ),
                                                v.description(
                                                  'MAP rule source and manual rule entries.',
                                                ),
                                              ),
                                              draft: v.pipe(
                                                v.partial(
                                                  v.object({
                                                    enabled: v.pipe(
                                                      v.nullable(v.boolean()),
                                                      v.description(
                                                        'Whether MAP-E draft mode is enabled.',
                                                      ),
                                                    ),
                                                  }),
                                                ),
                                                v.description('MAP-E draft mode.'),
                                              ),
                                            }),
                                          ),
                                          v.description(
                                            'MAP-E/MAP-T settings for the IPoE transition.',
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description(
                                      'Configuration options for IPoE transition IPv4 to IPv6.',
                                    ),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Generate a new vMX authentication token',
      operationId: 'createDeviceApplianceVmxAuthenticationToken',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    token: v.pipe(
                      v.string(),
                      v.description(
                        'The newly generated authentication token for the vMX instance',
                      ),
                    ),
                    expiresAt: v.pipe(
                      v.string(),
                      v.description('The expiration time for the token, in ISO 8601 format'),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    duration: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The duration in seconds. Will be between 5 and 120. Default is 20 seconds',
                      ),
                    ),
                    period: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The period in milliseconds. Will be between 100 and 1000. Default is 160 milliseconds',
                      ),
                    ),
                    duty: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The duty cycle as the percent active. Will be between 10 and 90. Default is 50',
                      ),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
                v.partial(
                  v.object({
                    ts: v.pipe(v.string(), v.description('The current time')),
                    zones: v.pipe(
                      v.partial(
                        v.object({
                          zoneId: v.pipe(
                            v.partial(
                              v.object({
                                person: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description('The count per type, dynamic'),
                                ),
                              }),
                            ),
                            v.description('The zone state, dynamic'),
                          ),
                        }),
                      ),
                      v.description('The zones state'),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.array(
                  v.partial(
                    v.object({
                      startTs: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('The start time'),
                      ),
                      endTs: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('The end time'),
                      ),
                      zoneId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The zone id')),
                      entrances: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The number of sentrances'),
                      ),
                      averageCount: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description('The average count'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
                v.array(
                  v.partial(
                    v.object({
                      startTs: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('The start time'),
                      ),
                      endTs: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('The end time'),
                      ),
                      zoneId: v.pipe(v.pipe(v.number(), v.integer()), v.description('The zone id')),
                      entrances: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The number of entrances'),
                      ),
                      averageCount: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description('The average count'),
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
    validator('param', v.object({ serial: v.string() })),
    validator('query', v.partial(v.object({ objectType: v.picklist(['person', 'vehicle']) }))),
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
                v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(v.string(), v.description('The zone ID')),
                      type: v.pipe(v.string(), v.description('The zone type')),
                      label: v.pipe(v.string(), v.description('The zone label')),
                      regionOfInterest: v.pipe(
                        v.partial(
                          v.object({
                            x0: v.pipe(v.string(), v.description('The x0 coordinate')),
                            y0: v.pipe(v.string(), v.description('The y0 coordinate')),
                            x1: v.pipe(v.string(), v.description('The x1 coordinate')),
                            y1: v.pipe(v.string(), v.description('The y1 coordinate')),
                          }),
                        ),
                        v.description('The region of interest'),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.array(
                  v.partial(
                    v.object({
                      startTs: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('The start time'),
                      ),
                      endTs: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('The end time'),
                      ),
                      entrances: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The number of entrances'),
                      ),
                      averageCount: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description('The average count'),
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
    validator('param', v.object({ serial: v.string(), zoneId: v.string() })),
    validator(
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
    describeRoute({
      description: 'Generate a video clip of up to 5 minutes long.',
      operationId: 'clipDeviceCamera',
      responses: {
        '202': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    url: v.pipe(v.string(), v.description('Url for the snapshot')),
                    expiry: v.pipe(
                      v.string(),
                      v.description('Expiration details for snapshot image access'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return custom analytics settings for a camera',
      operationId: 'getDeviceCameraCustomAnalytics',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    enabled: v.pipe(
                      v.boolean(),
                      v.description('Whether custom analytics is enabled'),
                    ),
                    artifactId: v.pipe(v.string(), v.description('Custom analytics artifact ID')),
                    parameters: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            name: v.pipe(v.string(), v.description('Name of the parameter')),
                            value: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('Value of the parameter'),
                            ),
                          }),
                        ),
                      ),
                      v.description('Parameters for the custom analytics workload'),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    enabled: v.pipe(
                      v.boolean(),
                      v.description('Whether custom analytics is enabled'),
                    ),
                    artifactId: v.pipe(v.string(), v.description('Custom analytics artifact ID')),
                    parameters: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            name: v.pipe(v.string(), v.description('Name of the parameter')),
                            value: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('Value of the parameter'),
                            ),
                          }),
                        ),
                      ),
                      v.description('Parameters for the custom analytics workload'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
                v.partial(
                  v.object({
                    url: v.pipe(v.string(), v.description('Url for the snapshot')),
                    expiry: v.pipe(
                      v.string(),
                      v.description('Expiration details for snapshot image access'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Returns quality and retention settings for the given camera',
      operationId: 'getDeviceCameraQualityAndRetention',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    profileId: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Quality and retention profile ID; null if not using a profile',
                      ),
                    ),
                    motionBasedRetentionEnabled: v.pipe(
                      v.boolean(),
                      v.description('Whether motion-based retention is enabled'),
                    ),
                    audioRecordingEnabled: v.pipe(
                      v.boolean(),
                      v.description('Whether audio recording is enabled'),
                    ),
                    restrictedBandwidthModeEnabled: v.pipe(
                      v.boolean(),
                      v.description('Whether restricted bandwidth mode is enabled'),
                    ),
                    quality: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        "Video quality; null when the camera's stored configuration cannot be decoded into a documented quality value",
                      ),
                    ),
                    resolution: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        "Video resolution; null when the camera's stored configuration cannot be decoded into a documented resolution value",
                      ),
                    ),
                    motionDetectorVersion: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Motion detector version'),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    profileId: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'Quality and retention profile ID; null if not using a profile',
                      ),
                    ),
                    motionBasedRetentionEnabled: v.pipe(
                      v.boolean(),
                      v.description('Whether motion-based retention is enabled'),
                    ),
                    audioRecordingEnabled: v.pipe(
                      v.boolean(),
                      v.description('Whether audio recording is enabled'),
                    ),
                    restrictedBandwidthModeEnabled: v.pipe(
                      v.boolean(),
                      v.description('Whether restricted bandwidth mode is enabled'),
                    ),
                    quality: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        "Video quality; null when the camera's stored configuration cannot be decoded into a documented quality value",
                      ),
                    ),
                    resolution: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        "Video resolution; null when the camera's stored configuration cannot be decoded into a documented resolution value",
                      ),
                    ),
                    motionDetectorVersion: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Motion detector version'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Returns sense settings for a given camera',
      operationId: 'getDeviceCameraSense',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    senseEnabled: v.pipe(
                      v.boolean(),
                      v.description('Whether MV Sense is enabled on the camera'),
                    ),
                    mqttBrokerId: v.pipe(
                      v.nullable(v.string()),
                      v.description('ID of the MQTT broker; null if MQTT is disabled'),
                    ),
                    mqttTopics: v.pipe(
                      v.array(v.string()),
                      v.description('MQTT topics the camera publishes to'),
                    ),
                    audioDetection: v.pipe(
                      v.partial(
                        v.object({
                          enabled: v.pipe(
                            v.boolean(),
                            v.description('Whether audio detection is enabled'),
                          ),
                        }),
                      ),
                      v.description('Audio detection configuration'),
                    ),
                    detectionModelId: v.pipe(
                      v.nullable(v.string()),
                      v.description('ID of the object detection model'),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    senseEnabled: v.pipe(
                      v.boolean(),
                      v.description('Whether MV Sense is enabled on the camera'),
                    ),
                    mqttBrokerId: v.pipe(
                      v.nullable(v.string()),
                      v.description('ID of the MQTT broker; null if MQTT is disabled'),
                    ),
                    mqttTopics: v.pipe(
                      v.array(v.string()),
                      v.description('MQTT topics the camera publishes to'),
                    ),
                    audioDetection: v.pipe(
                      v.partial(
                        v.object({
                          enabled: v.pipe(
                            v.boolean(),
                            v.description('Whether audio detection is enabled'),
                          ),
                        }),
                      ),
                      v.description('Audio detection configuration'),
                    ),
                    detectionModelId: v.pipe(
                      v.nullable(v.string()),
                      v.description('ID of the object detection model'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Returns the MV Sense object detection model list for the given camera',
      operationId: 'getDeviceCameraSenseObjectDetectionModels',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(v.string(), v.description('Model ID')),
                      description: v.pipe(v.string(), v.description('Model description')),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    externalRtspEnabled: v.pipe(
                      v.boolean(),
                      v.description('Boolean indicating if external rtsp stream is exposed'),
                    ),
                    rtspUrl: v.pipe(
                      v.string(),
                      v.description(
                        'External rstp url. Will only be returned if external rtsp stream is exposed',
                      ),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    externalRtspEnabled: v.pipe(
                      v.boolean(),
                      v.description('Boolean indicating if external rtsp stream is exposed'),
                    ),
                    rtspUrl: v.pipe(
                      v.string(),
                      v.description(
                        'External rstp url. Will only be returned if external rtsp stream is exposed',
                      ),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
                v.partial(
                  v.object({
                    url: v.pipe(v.string(), v.description('URL to the camera video stream')),
                    visionUrl: v.pipe(
                      v.string(),
                      v.description('URL to the Meraki Vision camera view'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Returns wireless profile assigned to the given camera',
      operationId: 'getDeviceCameraWirelessProfiles',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    ids: v.pipe(
                      v.partial(
                        v.object({
                          primary: v.pipe(v.string(), v.description('Primary wireless profile ID')),
                          secondary: v.pipe(
                            v.string(),
                            v.description('Secondary wireless profile ID'),
                          ),
                          backup: v.pipe(v.string(), v.description('Backup wireless profile ID')),
                        }),
                      ),
                      v.description('IDs of assigned wireless profiles'),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    ids: v.pipe(
                      v.partial(
                        v.object({
                          primary: v.pipe(v.string(), v.description('Primary wireless profile ID')),
                          secondary: v.pipe(
                            v.string(),
                            v.description('Secondary wireless profile ID'),
                          ),
                          backup: v.pipe(v.string(), v.description('Backup wireless profile ID')),
                        }),
                      ),
                      v.description('IDs of assigned wireless profiles'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Update the enablement of the geolocation feature for a device',
      operationId: 'updateDeviceCellularGeolocations',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    enabled: v.pipe(
                      v.boolean(),
                      v.description('Indicates whether geolocation is enabled for the device'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return the SIM and APN configurations for a cellular device.',
      operationId: 'getDeviceCellularSims',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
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
                          iccid: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('Integrated Circuit Card Identification Number'),
                            ),
                          ),
                          imsi: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('International Mobile Subscriber Identity'),
                            ),
                          ),
                          msisdn: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('Mobile Station Integrated Services Digital Network'),
                            ),
                          ),
                          isPrimary: v.pipe(
                            v.optional(v.boolean(), false),
                            v.description(
                              "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
                            ),
                          ),
                          status: v.optional(
                            v.pipe(
                              v.picklist([
                                'PIN required',
                                'PUK required',
                                'active',
                                'inserted',
                                'not inserted',
                                'standby',
                                'unknown',
                              ]),
                              v.description('Status of the SIM card.'),
                            ),
                          ),
                          apns: v.pipe(
                            v.optional(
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
                              [],
                            ),
                            v.description(
                              'APN configurations. If empty, the default APN will be used.',
                            ),
                          ),
                          ips: v.pipe(
                            v.optional(
                              v.array(
                                v.partial(
                                  v.object({
                                    translation: v.pipe(
                                      v.partial(
                                        v.object({
                                          type: v.pipe(
                                            v.literal('464XLAT'),
                                            v.description(
                                              "IP translation mechanism. Only '464XLAT' is currently supported.",
                                            ),
                                          ),
                                          status: v.pipe(
                                            v.picklist(['active', 'inactive', 'unknown']),
                                            v.description(
                                              'Observed runtime 464XLAT state for this cellular data connection.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'IP translation state for this cellular data connection.',
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              [],
                            ),
                            v.description('IP configurations for each cellular data connection.'),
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
                          enabled: v.pipe(v.boolean(), v.description('Failover to secondary SIM')),
                          timeout: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Failover timeout in seconds'),
                          ),
                        }),
                      ),
                      v.description('SIM Failover settings.'),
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
    validator('param', v.object({ serial: v.string() })),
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
                          iccid: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('Integrated Circuit Card Identification Number'),
                            ),
                          ),
                          imsi: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('International Mobile Subscriber Identity'),
                            ),
                          ),
                          msisdn: v.optional(
                            v.pipe(
                              v.string(),
                              v.description('Mobile Station Integrated Services Digital Network'),
                            ),
                          ),
                          isPrimary: v.pipe(
                            v.optional(v.boolean(), false),
                            v.description(
                              "If true, this SIM is activated on platform bootup. It must be true on single-SIM devices and is a required field for dual-SIM MGs unless it is being configured using 'simOrdering'.",
                            ),
                          ),
                          status: v.optional(
                            v.pipe(
                              v.picklist([
                                'PIN required',
                                'PUK required',
                                'active',
                                'inserted',
                                'not inserted',
                                'standby',
                                'unknown',
                              ]),
                              v.description('Status of the SIM card.'),
                            ),
                          ),
                          apns: v.pipe(
                            v.optional(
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
                              [],
                            ),
                            v.description(
                              'APN configurations. If empty, the default APN will be used.',
                            ),
                          ),
                          ips: v.pipe(
                            v.optional(
                              v.array(
                                v.partial(
                                  v.object({
                                    translation: v.pipe(
                                      v.partial(
                                        v.object({
                                          type: v.pipe(
                                            v.literal('464XLAT'),
                                            v.description(
                                              "IP translation mechanism. Only '464XLAT' is currently supported.",
                                            ),
                                          ),
                                          status: v.pipe(
                                            v.picklist(['active', 'inactive', 'unknown']),
                                            v.description(
                                              'Observed runtime 464XLAT state for this cellular data connection.',
                                            ),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'IP translation state for this cellular data connection.',
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              [],
                            ),
                            v.description('IP configurations for each cellular data connection.'),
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
                          enabled: v.pipe(v.boolean(), v.description('Failover to secondary SIM')),
                          timeout: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Failover timeout in seconds'),
                          ),
                        }),
                      ),
                      v.description('SIM Failover settings.'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Update the cellular band masks for a device',
      operationId: 'createDeviceCellularUplinksBandsMasksUpdate',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    bySlot: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            slot: v.pipe(
                              v.picklist(['sim1', 'sim2', 'sim3']),
                              v.description('SIM slot identifier'),
                            ),
                            bySignalType: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    type: v.pipe(
                                      v.picklist(['5GNSA', '5GSA', 'LTE']),
                                      v.description('Cellular connection type'),
                                    ),
                                    masked: v.pipe(
                                      v.array(v.string()),
                                      v.description(
                                        "List of masked band identifiers. For LTE use bands identifiers like '30', for 5G use band identifiers like 'n30', or 'all' when all bands are masked. Maximum 256 bands per signal type.",
                                      ),
                                    ),
                                    enabled: v.pipe(
                                      v.array(v.string()),
                                      v.description(
                                        "List of enabled band identifiers.  For LTE use bands identifiers like '30' and for 5G use band identifiers like 'n30'. Maximum 256 bands per signal type.",
                                      ),
                                    ),
                                    supported: v.pipe(
                                      v.array(v.string()),
                                      v.description(
                                        "List of supported band identifiers. For LTE use bands identifiers like '30' and for 5G use band identifiers like 'n30'. Maximum 256 bands per signal type.",
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              v.description(
                                'Signal settings for the SIM. Maximum 3 signal types per SIM slot.',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'SIMs associated with the device. Maximum 3 SIM slots per device.',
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Show the LAN Settings of a MG',
      operationId: 'getDeviceCellularGatewayLan',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    deviceName: v.pipe(v.string(), v.description('Name of the MG.')),
                    deviceLanIp: v.pipe(v.string(), v.description('Lan IP of the MG')),
                    deviceSubnet: v.pipe(
                      v.string(),
                      v.description('Subnet configuration of the MG.'),
                    ),
                    fixedIpAssignments: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            name: v.pipe(
                              v.string(),
                              v.description('A descriptive name of the assignment'),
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
                      ),
                      v.description('list of all fixed IP assignments for a single MG'),
                    ),
                    reservedIpRanges: v.pipe(
                      v.array(
                        v.partial(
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
                      ),
                      v.description('list of all reserved IP ranges for a single MG'),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    deviceName: v.pipe(v.string(), v.description('Name of the MG.')),
                    deviceLanIp: v.pipe(v.string(), v.description('Lan IP of the MG')),
                    deviceSubnet: v.pipe(
                      v.string(),
                      v.description('Subnet configuration of the MG.'),
                    ),
                    fixedIpAssignments: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            name: v.pipe(
                              v.string(),
                              v.description('A descriptive name of the assignment'),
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
                      ),
                      v.description('list of all fixed IP assignments for a single MG'),
                    ),
                    reservedIpRanges: v.pipe(
                      v.array(
                        v.partial(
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
                      ),
                      v.description('list of all reserved IP ranges for a single MG'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Returns the port forwarding rules for a single MG.',
      operationId: 'getDeviceCellularGatewayPortForwardingRules',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    rules: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            name: v.pipe(
                              v.string(),
                              v.description('A descriptive name for the rule'),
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
                            allowedIps: v.pipe(
                              v.array(v.string()),
                              v.description(
                                'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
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
                      ),
                      v.description('An array of port forwarding params'),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    rules: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            name: v.pipe(
                              v.string(),
                              v.description('A descriptive name for the rule'),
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
                            allowedIps: v.pipe(
                              v.array(v.string()),
                              v.description(
                                'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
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
                      ),
                      v.description('An array of port forwarding params'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
                v.object({
                  message: v.optional(v.pipe(v.string(), v.description('Human-readable outcome'))),
                  result: v.pipe(
                    v.partial(
                      v.object({
                        certificate: v.pipe(
                          v.partial(
                            v.object({ id: v.pipe(v.string(), v.description('Certificate ID')) }),
                          ),
                          v.description('Certificate reference'),
                        ),
                        serial: v.pipe(v.string(), v.description('Device serial number')),
                        feature: v.pipe(
                          v.partial(
                            v.object({
                              type: v.pipe(
                                v.picklist(['openroaming', 'radsec', 'zigbee']),
                                v.description('Feature type'),
                              ),
                            }),
                          ),
                          v.description('Feature this certificate served'),
                        ),
                      }),
                    ),
                    v.description('Revoked certificate details'),
                  ),
                }),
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
    validator('param', v.object({ serial: v.string(), certificateSerial: v.string() })),
    validator(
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
                v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(v.string(), v.description('The ID of the client')),
                      mac: v.pipe(v.string(), v.description('The MAC address of the client')),
                      description: v.pipe(
                        v.string(),
                        v.description('Short description of the client'),
                      ),
                      mdnsName: v.pipe(v.string(), v.description("The client's MDNS name")),
                      dhcpHostname: v.pipe(v.string(), v.description("The client's DHCP hostname")),
                      user: v.pipe(v.string(), v.description("The client user's name")),
                      ip: v.pipe(v.string(), v.description('The IP address of the client')),
                      vlan: v.pipe(
                        v.string(),
                        v.description(
                          'The client-assigned name of the VLAN the client is connected to',
                        ),
                      ),
                      namedVlan: v.pipe(
                        v.string(),
                        v.description(
                          'The owner-assigned name of the VLAN the client is connected to',
                        ),
                      ),
                      switchport: v.pipe(
                        v.string(),
                        v.description(
                          'The name of the switchport with clients on it, if the device is a switch',
                        ),
                      ),
                      adaptivePolicyGroup: v.pipe(
                        v.string(),
                        v.description('A description of the adaptive policy group'),
                      ),
                      usage: v.pipe(
                        v.partial(
                          v.object({
                            sent: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('Usage sent by the client'),
                            ),
                            recv: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description('Usage received by the client'),
                            ),
                          }),
                        ),
                        v.description('Client usage data for sent and received'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
                v.partial(
                  v.object({
                    arpTableId: v.pipe(
                      v.string(),
                      v.description(
                        'Id of the ARP table request. Used to check the status of the request.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description('GET this url to check the status of your ARP table request.'),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                        }),
                      ),
                      v.description('ARP table request parameters'),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the ARP table request.'),
                    ),
                    callback: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            ),
                          ),
                          url: v.pipe(
                            v.string(),
                            v.description(
                              'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            ),
                          ),
                          status: v.pipe(v.string(), v.description('The status of the callback')),
                        }),
                      ),
                      v.description('Information for callback used to send back results'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return an ARP table live tool job.',
      operationId: 'getDeviceLiveToolsArpTable',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    arpTableId: v.pipe(
                      v.string(),
                      v.description(
                        'Id of the ARP table request. Used to check the status of the request.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description('GET this url to check the status of your ARP table request.'),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                        }),
                      ),
                      v.description('ARP table request parameters'),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the ARP table request.'),
                    ),
                    entries: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            ip: v.pipe(
                              v.string(),
                              v.description('The IP address of the ARP table entry'),
                            ),
                            mac: v.pipe(
                              v.string(),
                              v.description('The MAC address of the ARP table entry'),
                            ),
                            vlanId: v.pipe(
                              v.nullable(v.pipe(v.number(), v.integer())),
                              v.description(
                                'The VLAN ID of the ARP table entry. This is null for Meraki wireless devices, or for ARP table entries that do not belong to a VLAN.',
                              ),
                            ),
                            interface: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'The interface name of the ARP table entry, such as Vlan1, Port-channel2, or GigabitEthernet1/0/1. This is null for non-Catalyst switches as well as Meraki wireless devices.',
                              ),
                            ),
                            lastUpdatedAt: v.pipe(
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ),
                              ),
                              v.description(
                                'Time of the last update of the ARP table entry. This is null for Meraki wireless devices.',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description('The ARP table entries'),
                    ),
                    error: v.pipe(
                      v.nullable(v.string()),
                      v.description('An error message for a failed execution'),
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
    validator('param', v.object({ serial: v.string(), arpTableId: v.string() })),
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
                v.partial(
                  v.object({
                    cableTestId: v.pipe(
                      v.string(),
                      v.description(
                        'Id of the cable test request. Used to check the status of the request.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description('GET this url to check the status of your cable test request.'),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                          ports: v.pipe(
                            v.array(v.string()),
                            v.description('A list of ports for which to perform the cable test.'),
                          ),
                        }),
                      ),
                      v.description('Cable test request parameters'),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the cable test request.'),
                    ),
                    callback: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            ),
                          ),
                          url: v.pipe(
                            v.string(),
                            v.description(
                              'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            ),
                          ),
                          status: v.pipe(v.string(), v.description('The status of the callback')),
                        }),
                      ),
                      v.description('Information for callback used to send back results'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return a cable test live tool job.',
      operationId: 'getDeviceLiveToolsCableTest',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    cableTestId: v.pipe(
                      v.string(),
                      v.description(
                        'Id of the cable test request. Used to check the status of the request.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description('GET this url to check the status of your cable test request.'),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                          ports: v.pipe(
                            v.array(v.string()),
                            v.description('A list of ports for which to perform the cable test.'),
                          ),
                        }),
                      ),
                      v.description('Cable test request parameters'),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the cable test request.'),
                    ),
                    results: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            port: v.pipe(
                              v.string(),
                              v.description('The port for which the test was performed.'),
                            ),
                            status: v.pipe(
                              v.picklist(['down', 'error', 'in-progress', 'up']),
                              v.description(
                                'The current status of the port. If the cable test is still being performed on the port, "in-progress" is used. If an error occurred during the cable test, "error" is used and the error property will be populated.',
                              ),
                            ),
                            speedMbps: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Speed in Mbps.  A speed of 0 indicates the port is down or the port speed is automatic.',
                              ),
                            ),
                            error: v.pipe(
                              v.string(),
                              v.description(
                                'If an error occurred during the cable test, the error message will be populated here.',
                              ),
                            ),
                            pairs: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    index: v.pipe(
                                      v.union([
                                        v.literal(0),
                                        v.literal(1),
                                        v.literal(2),
                                        v.literal(3),
                                      ]),
                                      v.description('The index of the twisted pair tested.'),
                                    ),
                                    status: v.pipe(
                                      v.picklist([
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
                                      ]),
                                      v.description('The test result of the twisted pair tested.'),
                                    ),
                                    lengthMeters: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('The detected length of the twisted pair.'),
                                    ),
                                  }),
                                ),
                              ),
                              v.description('Results for each twisted pair within the cable.'),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'Results of the cable test request, one for each requested port.',
                      ),
                    ),
                    error: v.pipe(
                      v.string(),
                      v.description('An error message for a failed execution'),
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
    validator('param', v.object({ serial: v.string(), id: v.string() })),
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
                v.partial(
                  v.object({
                    ledsBlinkId: v.pipe(v.string(), v.description('ID of led blink job')),
                    url: v.pipe(
                      v.string(),
                      v.description('GET this url to check the status of your leds blink request'),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the leds blink request'),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                          duration: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The duration to blink leds in seconds'),
                          ),
                        }),
                      ),
                      v.description('The parameters of the leds blink request'),
                    ),
                    error: v.pipe(
                      v.string(),
                      v.description(
                        'An error message for a failed Blink LEDs execution, if present',
                      ),
                    ),
                    callback: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            ),
                          ),
                          url: v.pipe(
                            v.string(),
                            v.description(
                              'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            ),
                          ),
                          status: v.pipe(v.string(), v.description('The status of the callback')),
                        }),
                      ),
                      v.description('Information for callback used to send back results'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return a blink LEDs job',
      operationId: 'getDeviceLiveToolsLedsBlink',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    ledsBlinkId: v.pipe(v.string(), v.description('ID of led blink job')),
                    url: v.pipe(
                      v.string(),
                      v.description('GET this url to check the status of your leds blink request'),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the leds blink request'),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                          duration: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The duration to blink leds in seconds'),
                          ),
                        }),
                      ),
                      v.description('The parameters of the leds blink request'),
                    ),
                    error: v.pipe(
                      v.string(),
                      v.description(
                        'An error message for a failed Blink LEDs execution, if present',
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
              },
            },
          },
        },
      },
      security: [{ oauth2: ['dashboard:general:config:read'] }],
      summary: 'Return a blink LEDs job',
      tags: ['devices', 'liveTools', 'leds', 'blink'],
    }),
    validator('param', v.object({ serial: v.string(), ledsBlinkId: v.string() })),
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
                v.partial(
                  v.object({
                    macTableId: v.pipe(
                      v.string(),
                      v.description(
                        'ID of the MAC table request. Used to check the status of the request.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description('GET this url to check the status of your MAC table request.'),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                          mac: v.pipe(
                            v.string(),
                            v.description(
                              "MAC address used to filter MAC table entries. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
                            ),
                          ),
                        }),
                      ),
                      v.description('MAC table request parameters'),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the MAC table request.'),
                    ),
                    callback: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            ),
                          ),
                          url: v.pipe(
                            v.string(),
                            v.description(
                              'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            ),
                          ),
                          status: v.pipe(v.string(), v.description('The status of the callback')),
                        }),
                      ),
                      v.description('Information for callback used to send back results'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return a MAC table live tool job.',
      operationId: 'getDeviceLiveToolsMacTable',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    macTableId: v.pipe(
                      v.string(),
                      v.description(
                        'ID of the MAC table request. Used to check the status of the request.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description('GET this url to check the status of your MAC table request.'),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                          mac: v.pipe(
                            v.string(),
                            v.description(
                              "MAC address used to filter MAC table entries. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
                            ),
                          ),
                        }),
                      ),
                      v.description('MAC table request parameters'),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the MAC table request.'),
                    ),
                    entries: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            mac: v.pipe(
                              v.string(),
                              v.description('The MAC address of the MAC entry'),
                            ),
                            port: v.pipe(
                              v.string(),
                              v.description('The name of the interface of the MAC entry'),
                            ),
                            vlanId: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The vlan id of the MAC entry'),
                            ),
                          }),
                        ),
                      ),
                      v.description('MAC address table entries'),
                    ),
                    error: v.pipe(
                      v.string(),
                      v.description('An error message for a failed execution'),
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
    validator('param', v.object({ serial: v.string(), macTableId: v.string() })),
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
                v.partial(
                  v.object({
                    multicastRoutingId: v.pipe(
                      v.string(),
                      v.description(
                        'ID of the Multicast routing request. Used to check the status of the request.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'GET this URL to check the status of your Multicast routing request.',
                      ),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                        }),
                      ),
                      v.description('Multicast routing request parameters'),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the Multicast routing request.'),
                    ),
                    callback: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            ),
                          ),
                          url: v.pipe(
                            v.string(),
                            v.description(
                              'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            ),
                          ),
                          status: v.pipe(v.string(), v.description('The status of the callback')),
                        }),
                      ),
                      v.description('Information for callback used to send back results'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return a Multicast routing live tool job.',
      operationId: 'getDeviceLiveToolsMulticastRouting',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    multicastRoutingId: v.pipe(
                      v.string(),
                      v.description(
                        'ID of the Multicast routing request. Used to check the status of the request.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'GET this URL to check the status of your Multicast routing request.',
                      ),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                        }),
                      ),
                      v.description('Multicast routing request parameters'),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the Multicast routing request.'),
                    ),
                    interfaces: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            ip: v.pipe(v.string(), v.description('Interface IP address')),
                            name: v.pipe(v.string(), v.description('Interface name')),
                            vrf: v.pipe(
                              v.string(),
                              v.description(
                                'VRF name for the interface. Included on networks with IOS XE 17.18 or higher',
                              ),
                            ),
                            vrfType: v.pipe(
                              v.string(),
                              v.description(
                                'VRF type for the interface. Included on networks with IOS XE 17.18 or higher',
                              ),
                            ),
                            ipVersion: v.pipe(
                              v.string(),
                              v.description(
                                'IP version for the interface. Included on networks with IOS XE 17.18 or higher',
                              ),
                            ),
                            subnet: v.pipe(
                              v.string(),
                              v.description('Subnet containing the interface'),
                            ),
                            flags: v.pipe(
                              v.array(
                                v.picklist(['DISABLED', 'DOWN', 'DR', 'DVMRP', 'NO-NBR', 'PIM']),
                              ),
                              v.description('List of flags (unordered)'),
                            ),
                            neighbors: v.pipe(
                              v.array(v.string()),
                              v.description('Array of PIM Neighbor IP Addresses'),
                            ),
                          }),
                        ),
                      ),
                      v.description('The interfaces that have PIM enabled'),
                    ),
                    routes: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            source: v.pipe(v.string(), v.description('Source IP or "Any"')),
                            group: v.pipe(v.string(), v.description('Group IP address')),
                            vrf: v.pipe(
                              v.string(),
                              v.description(
                                'VRF name for the route. Included on networks with IOS XE 17.18 or higher',
                              ),
                            ),
                            ipVersion: v.pipe(
                              v.string(),
                              v.description(
                                'IP version for the route. Included on networks with IOS XE 17.18 or higher',
                              ),
                            ),
                            rendezvousPoint: v.pipe(
                              v.string(),
                              v.description('IP address of the rendezvous point'),
                            ),
                            incomingInterfaceName: v.pipe(
                              v.string(),
                              v.description('Name of the Virtual Interface traffic is arriving on'),
                            ),
                            outgoingInterfaceNames: v.pipe(
                              v.array(v.string()),
                              v.description('Array of outgoing Virtual Interface names'),
                            ),
                            flags: v.pipe(
                              v.array(
                                v.picklist([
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
                                ]),
                              ),
                              v.description('List of flags (unordered)'),
                            ),
                          }),
                        ),
                      ),
                      v.description('The multicast routes'),
                    ),
                    error: v.pipe(v.string(), v.description('Description of the error.')),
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
    validator('param', v.object({ serial: v.string(), multicastRoutingId: v.string() })),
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
                v.partial(
                  v.object({
                    pingId: v.pipe(
                      v.string(),
                      v.description('Id to check the status of your ping request.'),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description('GET this url to check the status of your ping request.'),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                          target: v.pipe(v.string(), v.description('IP address or FQDN to ping')),
                          count: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of pings to send. [1..5], default 5'),
                          ),
                        }),
                      ),
                      v.description('Ping request parameters'),
                    ),
                    status: v.pipe(v.string(), v.description('Status of the ping request.')),
                    callback: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            ),
                          ),
                          url: v.pipe(
                            v.string(),
                            v.description(
                              'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            ),
                          ),
                          status: v.pipe(v.string(), v.description('The status of the callback')),
                        }),
                      ),
                      v.description('Information for callback used to send back results'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
                v.partial(
                  v.object({
                    pingId: v.pipe(
                      v.string(),
                      v.description('Id to check the status of your ping request.'),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description('GET this url to check the status of your ping request.'),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                          target: v.pipe(v.string(), v.description('IP address or FQDN to ping')),
                          count: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of pings to send. [1..5], default 5'),
                          ),
                        }),
                      ),
                      v.description('Ping request parameters'),
                    ),
                    status: v.pipe(v.string(), v.description('Status of the ping request.')),
                    results: v.pipe(
                      v.partial(
                        v.object({
                          sent: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of packets sent'),
                          ),
                          received: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of packets received'),
                          ),
                          loss: v.pipe(
                            v.partial(
                              v.object({
                                percentage: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                  v.description('Percentage of packets lost'),
                                ),
                              }),
                            ),
                            v.description('Lost packets'),
                          ),
                          latencies: v.pipe(
                            v.partial(
                              v.object({
                                minimum: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                  v.description('Minimum latency'),
                                ),
                                average: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                  v.description('Average latency'),
                                ),
                                maximum: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                  v.description('Maximum latency'),
                                ),
                              }),
                            ),
                            v.description('Packet latency stats'),
                          ),
                          replies: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  sequenceId: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Sequence ID of the packet'),
                                  ),
                                  size: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Size of the packet in bytes'),
                                  ),
                                  latency: v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.minValue(-3.4028234663852886e38),
                                      v.maxValue(3.4028234663852886e38),
                                    ),
                                    v.description('Latency of the packet in milliseconds'),
                                  ),
                                }),
                              ),
                            ),
                            v.description('Received packets'),
                          ),
                        }),
                      ),
                      v.description('Results of the ping request.'),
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
    validator('param', v.object({ serial: v.string(), id: v.string() })),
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
                v.partial(
                  v.object({
                    pingId: v.pipe(
                      v.string(),
                      v.description('Id to check the status of your ping request.'),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description('GET this url to check the status of your ping request.'),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                          count: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of pings to send. [1..5], default 5'),
                          ),
                        }),
                      ),
                      v.description('Ping request parameters'),
                    ),
                    status: v.pipe(v.string(), v.description('Status of the ping request.')),
                    callback: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            ),
                          ),
                          url: v.pipe(
                            v.string(),
                            v.description(
                              'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            ),
                          ),
                          status: v.pipe(v.string(), v.description('The status of the callback')),
                        }),
                      ),
                      v.description('Information for callback used to send back results'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
                v.partial(
                  v.object({
                    pingId: v.pipe(
                      v.string(),
                      v.description('Id to check the status of your ping request.'),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description('GET this url to check the status of your ping request.'),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                          count: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of pings to send. [1..5], default 5'),
                          ),
                        }),
                      ),
                      v.description('Ping request parameters'),
                    ),
                    status: v.pipe(v.string(), v.description('Status of the ping request.')),
                    results: v.pipe(
                      v.partial(
                        v.object({
                          sent: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of packets sent'),
                          ),
                          received: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Number of packets received'),
                          ),
                          loss: v.pipe(
                            v.partial(
                              v.object({
                                percentage: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                  v.description('Percentage of packets lost'),
                                ),
                              }),
                            ),
                            v.description('Lost packets'),
                          ),
                          latencies: v.pipe(
                            v.partial(
                              v.object({
                                minimum: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                  v.description('Minimum latency'),
                                ),
                                average: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                  v.description('Average latency'),
                                ),
                                maximum: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                  v.description('Maximum latency'),
                                ),
                              }),
                            ),
                            v.description('Packet latency stats'),
                          ),
                          replies: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  sequenceId: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Sequence ID of the packet'),
                                  ),
                                  size: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('Size of the packet in bytes'),
                                  ),
                                  latency: v.pipe(
                                    v.pipe(
                                      v.number(),
                                      v.minValue(-3.4028234663852886e38),
                                      v.maxValue(3.4028234663852886e38),
                                    ),
                                    v.description('Latency of the packet in milliseconds'),
                                  ),
                                }),
                              ),
                            ),
                            v.description('Received packets'),
                          ),
                        }),
                      ),
                      v.description('Results of the ping request.'),
                    ),
                    callback: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            ),
                          ),
                          url: v.pipe(
                            v.string(),
                            v.description(
                              'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            ),
                          ),
                          status: v.pipe(v.string(), v.description('The status of the callback')),
                        }),
                      ),
                      v.description('Information for callback used to send back results'),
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
    validator('param', v.object({ serial: v.string(), id: v.string() })),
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
                v.partial(
                  v.object({
                    cyclePortId: v.pipe(v.string(), v.description('ID of the cycle port request')),
                    url: v.pipe(
                      v.string(),
                      v.description('GET this URL to check the status of your cycle port request.'),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                          ports: v.pipe(
                            v.array(v.string()),
                            v.description('A list of ports to cycle'),
                          ),
                        }),
                      ),
                      v.description('Cycle port request parameters'),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the cycle port request'),
                    ),
                    callback: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            ),
                          ),
                          url: v.pipe(
                            v.string(),
                            v.description(
                              'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            ),
                          ),
                          status: v.pipe(v.string(), v.description('The status of the callback')),
                        }),
                      ),
                      v.description('Information for callback used to send back results'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return a cycle port live tool job.',
      operationId: 'getDeviceLiveToolsPortsCycle',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    cyclePortId: v.pipe(v.string(), v.description('ID of the cycle port request')),
                    url: v.pipe(
                      v.string(),
                      v.description('GET this URL to check the status of your cycle port request.'),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                          ports: v.pipe(
                            v.array(v.string()),
                            v.description('A list of ports to cycle'),
                          ),
                        }),
                      ),
                      v.description('Cycle port request parameters'),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the cycle port request'),
                    ),
                    error: v.pipe(
                      v.string(),
                      v.description(
                        'An error message for a failed cycle port execution, if present',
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
    validator('param', v.object({ serial: v.string(), id: v.string() })),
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
                v.partial(
                  v.object({
                    jobId: v.pipe(
                      v.string(),
                      v.description(
                        'Id of the port status request. Used to check the status of the request.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'GET this url to check the status of your port status request.',
                      ),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                        }),
                      ),
                      v.description('Port status request parameters'),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the port status request.'),
                    ),
                    callback: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            ),
                          ),
                          url: v.pipe(
                            v.string(),
                            v.description(
                              'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            ),
                          ),
                          status: v.pipe(v.string(), v.description('The status of the callback')),
                        }),
                      ),
                      v.description('Information for callback used to send back results'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return a port status live tool job.',
      operationId: 'getDeviceLiveToolsPortsStatus',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    jobId: v.pipe(
                      v.string(),
                      v.description(
                        'Id of the port status request. Used to check the status of the request.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'GET this url to check the status of your port status request.',
                      ),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                        }),
                      ),
                      v.description('Port status request parameters'),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the port status request.'),
                    ),
                    results: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            portId: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The identifier for the port'),
                            ),
                            interface: v.pipe(
                              v.partial(
                                v.object({
                                  name: v.pipe(
                                    v.string(),
                                    v.description('The full interface identifier for this port'),
                                  ),
                                  slot: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('The slot for this port'),
                                  ),
                                  subslot: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('The subslot for this port'),
                                  ),
                                  number: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('The leaf interface number for this port'),
                                  ),
                                }),
                              ),
                              v.description('The structured interface identifier for this port'),
                            ),
                            speed: v.pipe(v.string(), v.description('The negotiated port speed')),
                            status: v.pipe(
                              v.picklist(['connected', 'disconnected']),
                              v.description('The current link status of the port'),
                            ),
                            duplex: v.pipe(
                              v.boolean(),
                              v.description('Whether the port is in full-duplex mode'),
                            ),
                            enabled: v.pipe(
                              v.boolean(),
                              v.description('Whether the port is administratively enabled'),
                            ),
                            power: v.pipe(
                              v.partial(
                                v.object({
                                  isDrawing: v.pipe(
                                    v.boolean(),
                                    v.description('Whether the port is drawing power'),
                                  ),
                                }),
                              ),
                              v.description('Power state of the port'),
                            ),
                          }),
                        ),
                      ),
                      v.description('Port status results'),
                    ),
                    errors: v.pipe(
                      v.array(v.string()),
                      v.description('Any errors encountered while retrieving port status'),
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
    validator('param', v.object({ serial: v.string(), jobId: v.string() })),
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
                v.partial(
                  v.object({
                    jobId: v.pipe(
                      v.string(),
                      v.description(
                        'Id of the power usage request. Used to check the status of the request.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'GET this url to check the status of your power usage request.',
                      ),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                        }),
                      ),
                      v.description('Power usage request parameters'),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the power usage request.'),
                    ),
                    callback: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            ),
                          ),
                          url: v.pipe(
                            v.string(),
                            v.description(
                              'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            ),
                          ),
                          status: v.pipe(v.string(), v.description('The status of the callback')),
                        }),
                      ),
                      v.description('Information for callback used to send back results'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
                v.partial(
                  v.object({
                    jobId: v.pipe(
                      v.string(),
                      v.description(
                        'Id of the power usage request. Used to check the status of the request.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'GET this url to check the status of your power usage request.',
                      ),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                        }),
                      ),
                      v.description('Power usage request parameters'),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the power usage request.'),
                    ),
                    results: v.pipe(
                      v.partial(
                        v.object({
                          instant: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Instantaneous device power usage measured when this job result was generated.',
                            ),
                          ),
                          peak: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Highest device power usage observed since the last reboot.',
                            ),
                          ),
                          budget: v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'Total power reserved for the device, defined by hardware and system specifications.',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'Power values, in watts, reported by the device for this job result.',
                      ),
                    ),
                    errors: v.pipe(
                      v.array(v.string()),
                      v.description('Any errors encountered while retrieving power usage details'),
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
    validator('param', v.object({ serial: v.string(), jobId: v.string() })),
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
                v.partial(
                  v.object({
                    jobId: v.pipe(
                      v.string(),
                      v.description(
                        'ID of the route details request. Used to check the status of the request.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'GET this URL to check the status of your route details request.',
                      ),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number.')),
                          type: v.pipe(
                            v.literal('BGP'),
                            v.description(
                              "The route type to inspect. The only supported value is 'BGP'.",
                            ),
                          ),
                          vrf: v.pipe(
                            v.partial(
                              v.object({
                                name: v.pipe(
                                  v.string(),
                                  v.description('The name of the route VRF.'),
                                ),
                              }),
                            ),
                            v.description('The route VRF to inspect.'),
                          ),
                          destination: v.pipe(
                            v.partial(
                              v.object({
                                subnet: v.pipe(
                                  v.string(),
                                  v.description('The destination subnet in CIDR format.'),
                                ),
                              }),
                            ),
                            v.description('The route destination to inspect.'),
                          ),
                          nextHop: v.pipe(
                            v.partial(
                              v.object({
                                address: v.pipe(
                                  v.string(),
                                  v.description('The IP address of the next hop.'),
                                ),
                              }),
                            ),
                            v.description('The next hop to inspect.'),
                          ),
                        }),
                      ),
                      v.description('Route details request parameters.'),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the route details request.'),
                    ),
                    callback: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            ),
                          ),
                          url: v.pipe(
                            v.string(),
                            v.description(
                              'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            ),
                          ),
                          status: v.pipe(v.string(), v.description('The status of the callback')),
                        }),
                      ),
                      v.description('Information for callback used to send back results'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return a route details live tool job for a device.',
      operationId: 'getDeviceLiveToolsRouteDetail',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    jobId: v.pipe(
                      v.string(),
                      v.description(
                        'ID of the route details request. Used to check the status of the request.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'GET this URL to check the status of your route details request.',
                      ),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number.')),
                          type: v.pipe(
                            v.literal('BGP'),
                            v.description(
                              "The route type to inspect. The only supported value is 'BGP'.",
                            ),
                          ),
                          vrf: v.pipe(
                            v.partial(
                              v.object({
                                name: v.pipe(
                                  v.string(),
                                  v.description('The name of the route VRF.'),
                                ),
                              }),
                            ),
                            v.description('The route VRF to inspect.'),
                          ),
                          destination: v.pipe(
                            v.partial(
                              v.object({
                                subnet: v.pipe(
                                  v.string(),
                                  v.description('The destination subnet in CIDR format.'),
                                ),
                              }),
                            ),
                            v.description('The route destination to inspect.'),
                          ),
                          nextHop: v.pipe(
                            v.partial(
                              v.object({
                                address: v.pipe(
                                  v.string(),
                                  v.description('The IP address of the next hop.'),
                                ),
                              }),
                            ),
                            v.description('The next hop to inspect.'),
                          ),
                        }),
                      ),
                      v.description('Route details request parameters.'),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the route details request.'),
                    ),
                    results: v.pipe(
                      v.partial(
                        v.object({
                          isActive: v.pipe(
                            v.boolean(),
                            v.description('Whether the device reports the route as active.'),
                          ),
                          bgp: v.pipe(
                            v.partial(
                              v.object({
                                type: v.pipe(
                                  v.picklist(['EBGP', 'IBGP']),
                                  v.description('The BGP route type reported by the device.'),
                                ),
                                metrics: v.pipe(
                                  v.partial(
                                    v.object({
                                      localPreference: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description(
                                          'Value reported by the device to choose preferred exit paths within an autonomous system. Higher values are preferred.',
                                        ),
                                      ),
                                      multiExitDiscriminator: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description(
                                          'Value reported by the device to influence inbound traffic from neighboring autonomous systems. Lower values are preferred.',
                                        ),
                                      ),
                                      weight: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description(
                                          'Cisco-proprietary value reported by the device to choose a local route path. Higher values are preferred.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('BGP route metrics reported by the device.'),
                                ),
                                autonomousSystem: v.pipe(
                                  v.partial(
                                    v.object({
                                      path: v.pipe(
                                        v.array(v.pipe(v.number(), v.integer())),
                                        v.description(
                                          'The BGP autonomous system path reported by the device. When multiple values are present, they are ordered from the most recently prepended AS — typically the neighboring AS — toward the originating AS.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description(
                                    'BGP autonomous system details reported by the device.',
                                  ),
                                ),
                                communities: v.pipe(
                                  v.partial(
                                    v.object({
                                      extended: v.pipe(
                                        v.array(v.string()),
                                        v.description(
                                          'Extended BGP community values reported by the device.',
                                        ),
                                      ),
                                    }),
                                  ),
                                  v.description('BGP community details reported by the device.'),
                                ),
                              }),
                            ),
                            v.description('BGP route details returned by the device.'),
                          ),
                        }),
                      ),
                      v.description('Route details returned by the device for this job result.'),
                    ),
                    errors: v.pipe(
                      v.array(v.string()),
                      v.description('Any errors encountered while retrieving route details.'),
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
    validator('param', v.object({ serial: v.string(), jobId: v.string() })),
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
                v.partial(
                  v.object({
                    lookupId: v.pipe(
                      v.string(),
                      v.description(
                        'Id of the route table lookup request. Used to check the status of the request.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'GET this url to check the status of your routing table lookup request.',
                      ),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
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
                                  v.description(
                                    'The destination subnet in CIDR format to find matching routes',
                                  ),
                                ),
                              }),
                            ),
                            v.description('The destination details to lookup'),
                          ),
                          nextHop: v.pipe(
                            v.partial(
                              v.object({
                                address: v.pipe(
                                  v.string(),
                                  v.description('The IP address of the next hop'),
                                ),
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
                                      id: v.pipe(
                                        v.string(),
                                        v.description('The Network ID of the VPN peer'),
                                      ),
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
                        }),
                      ),
                      v.description('Routing table lookup request parameters'),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the routing table lookup request.'),
                    ),
                    callback: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            ),
                          ),
                          url: v.pipe(
                            v.string(),
                            v.description(
                              'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            ),
                          ),
                          status: v.pipe(v.string(), v.description('The status of the callback')),
                        }),
                      ),
                      v.description('Information for callback used to send back results'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
                v.partial(
                  v.object({
                    lookupId: v.pipe(
                      v.string(),
                      v.description(
                        'Id of the route table lookup request. Used to check the status of the request.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'GET this url to check the status of your routing table lookup request.',
                      ),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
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
                                  v.description(
                                    'The destination subnet in CIDR format to find matching routes',
                                  ),
                                ),
                              }),
                            ),
                            v.description('The destination details to lookup'),
                          ),
                          nextHop: v.pipe(
                            v.partial(
                              v.object({
                                address: v.pipe(
                                  v.string(),
                                  v.description('The IP address of the next hop'),
                                ),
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
                                      id: v.pipe(
                                        v.string(),
                                        v.description('The Network ID of the VPN peer'),
                                      ),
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
                        }),
                      ),
                      v.description('Routing table lookup request parameters'),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the routing table lookup request.'),
                    ),
                    entries: v.pipe(
                      v.array(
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
                            subnet: v.pipe(
                              v.string(),
                              v.description('The subnet of the route in CIDR format'),
                            ),
                            nextHops: v.pipe(
                              v.array(
                                v.partial(
                                  v.object({
                                    number: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'The priority of the next hop starting from 0. Lower numbers indicate higher priority.',
                                      ),
                                    ),
                                    address: v.pipe(
                                      v.string(),
                                      v.description('The IP address of the next hop'),
                                    ),
                                    vlan: v.pipe(
                                      v.partial(
                                        v.object({
                                          id: v.pipe(v.string(), v.description('VLAN ID')),
                                          name: v.pipe(v.string(), v.description('VLAN name')),
                                        }),
                                      ),
                                      v.description('The VLAN associated with this next hop'),
                                    ),
                                    vpn: v.pipe(
                                      v.partial(
                                        v.object({
                                          peer: v.pipe(
                                            v.partial(
                                              v.object({
                                                id: v.pipe(
                                                  v.string(),
                                                  v.description('The Network ID of the VPN peer'),
                                                ),
                                                name: v.pipe(
                                                  v.string(),
                                                  v.description('The name of the VPN peer'),
                                                ),
                                              }),
                                            ),
                                            v.description('The VPN peer details'),
                                          ),
                                        }),
                                      ),
                                      v.description(
                                        'The VPN peer details, if the next hop is a VPN peer',
                                      ),
                                    ),
                                  }),
                                ),
                              ),
                              v.description(
                                'Ordered list of ECMP(Equal cost multiple path) next hops for the destination subnet',
                              ),
                            ),
                            ipVersion: v.pipe(
                              v.picklist(['ipv4', 'ipv6']),
                              v.description("The IP version of the route'"),
                            ),
                            vrf: v.pipe(
                              v.partial(
                                v.object({ name: v.pipe(v.string(), v.description('VRF name')) }),
                              ),
                              v.description('The VRF details for the route'),
                            ),
                          }),
                        ),
                      ),
                      v.description('Routing table entries that match the search criteria'),
                    ),
                    errors: v.pipe(
                      v.array(v.string()),
                      v.description('An error message for a failed execution'),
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
    validator('param', v.object({ serial: v.string(), id: v.string() })),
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
                v.partial(
                  v.object({
                    summaryId: v.pipe(
                      v.string(),
                      v.description(
                        'Id of the route table summary request. Used to check the status of the request.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'GET this url to check the status of your routing table summary request.',
                      ),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the routing table summary request.'),
                    ),
                    callback: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            ),
                          ),
                          url: v.pipe(
                            v.string(),
                            v.description(
                              'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            ),
                          ),
                          status: v.pipe(v.string(), v.description('The status of the callback')),
                        }),
                      ),
                      v.description('Information for callback used to send back results'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
                v.partial(
                  v.object({
                    summaryId: v.pipe(
                      v.string(),
                      v.description(
                        'Id of the route table summary request. Used to check the status of the request.',
                      ),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'GET this url to check the status of your routing table summary request.',
                      ),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the routing table summary request.'),
                    ),
                    counts: v.pipe(
                      v.partial(
                        v.object({
                          total: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Total number of routes in the routing table'),
                          ),
                          byVrf: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  name: v.pipe(v.string(), v.description('Name of the VRF')),
                                  byProtocol: v.pipe(
                                    v.partial(
                                      v.object({
                                        ipv4: v.pipe(
                                          v.partial(
                                            v.object({
                                              total: v.pipe(
                                                v.pipe(v.number(), v.integer()),
                                                v.description(
                                                  'The total IPv4 route count in the VRF',
                                                ),
                                              ),
                                            }),
                                          ),
                                          v.description('The IPv4 counts in the VRF'),
                                        ),
                                        ipv6: v.pipe(
                                          v.partial(
                                            v.object({
                                              total: v.pipe(
                                                v.pipe(v.number(), v.integer()),
                                                v.description(
                                                  'The total IPv6 route count in the VRF',
                                                ),
                                              ),
                                            }),
                                          ),
                                          v.description('The IPv6 counts in the VRF'),
                                        ),
                                      }),
                                    ),
                                    v.description('Routing table counts by protocol'),
                                  ),
                                }),
                              ),
                            ),
                            v.description('Routing table counts by VRF'),
                          ),
                        }),
                      ),
                      v.description('Routing table summary counts'),
                    ),
                    errors: v.pipe(
                      v.array(v.string()),
                      v.description('An error message for a failed execution'),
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
    validator('param', v.object({ serial: v.string(), id: v.string() })),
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
                v.partial(
                  v.object({
                    throughputTestId: v.pipe(
                      v.string(),
                      v.description('ID of throughput test job'),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'GET this url to check the status of your throughput test request',
                      ),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the throughput test request'),
                    ),
                    result: v.pipe(
                      v.partial(
                        v.object({
                          speeds: v.pipe(
                            v.partial(
                              v.object({
                                downstream: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                  v.description('Shows the download speed from shard (Mbps)'),
                                ),
                              }),
                            ),
                            v.description('Shows the speeds (Mbps)'),
                          ),
                        }),
                      ),
                      v.description('Result of the throughput test request'),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                        }),
                      ),
                      v.description('The parameters of the throughput test request'),
                    ),
                    error: v.pipe(v.string(), v.description('Description of the error.')),
                    callback: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            ),
                          ),
                          url: v.pipe(
                            v.string(),
                            v.description(
                              'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            ),
                          ),
                          status: v.pipe(v.string(), v.description('The status of the callback')),
                        }),
                      ),
                      v.description('Information for callback used to send back results'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return a throughput test job',
      operationId: 'getDeviceLiveToolsThroughputTest',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    throughputTestId: v.pipe(
                      v.string(),
                      v.description('ID of throughput test job'),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description(
                        'GET this url to check the status of your throughput test request',
                      ),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the throughput test request'),
                    ),
                    result: v.pipe(
                      v.partial(
                        v.object({
                          speeds: v.pipe(
                            v.partial(
                              v.object({
                                downstream: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                  v.description('Shows the download speed from shard (Mbps)'),
                                ),
                              }),
                            ),
                            v.description('Shows the speeds (Mbps)'),
                          ),
                        }),
                      ),
                      v.description('Result of the throughput test request'),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                        }),
                      ),
                      v.description('The parameters of the throughput test request'),
                    ),
                    error: v.pipe(v.string(), v.description('Description of the error.')),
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
    validator('param', v.object({ serial: v.string(), throughputTestId: v.string() })),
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
                v.partial(
                  v.object({
                    wakeOnLanId: v.pipe(v.string(), v.description('ID of the Wake-on-LAN job')),
                    url: v.pipe(
                      v.string(),
                      v.description('GET this url to check the status of your ping request'),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the Wake-on-LAN request'),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                          vlanId: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description("The target's VLAN (1 to 4094)"),
                          ),
                          mac: v.pipe(v.string(), v.description("The target's MAC address")),
                        }),
                      ),
                      v.description('The parameters of the Wake-on-LAN request'),
                    ),
                    error: v.pipe(
                      v.string(),
                      v.description('An error message for a failed execution'),
                    ),
                    callback: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description(
                              'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                            ),
                          ),
                          url: v.pipe(
                            v.string(),
                            v.description(
                              'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                            ),
                          ),
                          status: v.pipe(v.string(), v.description('The status of the callback')),
                        }),
                      ),
                      v.description('Information for callback used to send back results'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return a Wake-on-LAN job',
      operationId: 'getDeviceLiveToolsWakeOnLan',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    wakeOnLanId: v.pipe(v.string(), v.description('ID of the Wake-on-LAN job')),
                    url: v.pipe(
                      v.string(),
                      v.description('GET this url to check the status of your ping request'),
                    ),
                    status: v.pipe(
                      v.picklist(['complete', 'failed', 'new', 'ready', 'running', 'scheduled']),
                      v.description('Status of the Wake-on-LAN request'),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                          vlanId: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description("The target's VLAN (1 to 4094)"),
                          ),
                          mac: v.pipe(v.string(), v.description("The target's MAC address")),
                        }),
                      ),
                      v.description('The parameters of the Wake-on-LAN request'),
                    ),
                    error: v.pipe(
                      v.string(),
                      v.description('An error message for a failed execution'),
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
    validator('param', v.object({ serial: v.string(), wakeOnLanId: v.string() })),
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
                v.partial(
                  v.object({
                    sourceMac: v.pipe(v.string(), v.description('Source MAC address')),
                    ports: v.pipe(
                      v.record(
                        v.string(),
                        v.pipe(
                          v.partial(
                            v.object({
                              lldp: v.pipe(
                                v.partial(
                                  v.object({
                                    systemName: v.pipe(
                                      v.string(),
                                      v.description('Device system name'),
                                    ),
                                    systemDescription: v.pipe(
                                      v.string(),
                                      v.description('Device system description'),
                                    ),
                                    portId: v.pipe(v.string(), v.description('ID for the port')),
                                    chassisId: v.pipe(v.string(), v.description('Chassis ID')),
                                    managementVlan: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Management VLAN'),
                                    ),
                                    portVlan: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Port VLAN'),
                                    ),
                                    managementAddress: v.pipe(
                                      v.string(),
                                      v.description('Management IP address'),
                                    ),
                                    portDescription: v.pipe(
                                      v.string(),
                                      v.description('Port description'),
                                    ),
                                    systemCapabilities: v.pipe(
                                      v.string(),
                                      v.description('System capabilities'),
                                    ),
                                    sourcePort: v.pipe(v.string(), v.description('Source port')),
                                  }),
                                ),
                                v.description('lldp information'),
                              ),
                              cdp: v.pipe(
                                v.partial(
                                  v.object({
                                    platform: v.pipe(v.string(), v.description('Platform')),
                                    deviceId: v.pipe(
                                      v.string(),
                                      v.description('ID for the device'),
                                    ),
                                    model: v.pipe(
                                      v.string(),
                                      v.description('Model for the device'),
                                    ),
                                    version: v.pipe(
                                      v.string(),
                                      v.description('Version for the device'),
                                    ),
                                    portId: v.pipe(v.string(), v.description('ID for the port')),
                                    nativeVlan: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('Native VLAN'),
                                    ),
                                    vtpManagementDomain: v.pipe(
                                      v.string(),
                                      v.description('VTP management domain'),
                                    ),
                                    capabilities: v.pipe(v.string(), v.description('Capabilities')),
                                    address: v.pipe(
                                      v.string(),
                                      v.description('Management IP address'),
                                    ),
                                    sourcePort: v.pipe(v.string(), v.description('Source port')),
                                  }),
                                ),
                                v.description('cdp information'),
                              ),
                              deviceMac: v.pipe(
                                v.string(),
                                v.description('MAC address for the device'),
                              ),
                              device: v.pipe(
                                v.partial(
                                  v.object({
                                    url: v.pipe(
                                      v.string(),
                                      v.description('Dashboard Url for the device'),
                                    ),
                                  }),
                                ),
                                v.description('Associated device information'),
                              ),
                            }),
                          ),
                          v.description('lldp and/or cdp information, keyed by port'),
                        ),
                      ),
                      v.description('Mapping of ports to lldp and/or cdp information'),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.array(
                  v.partial(
                    v.object({
                      startTime: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Start time of the sample'),
                      ),
                      endTime: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('End time of the sample'),
                      ),
                      lossPercent: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description('Percentage of packets lost'),
                      ),
                      latencyMs: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description('Latency in milliseconds'),
                      ),
                      goodput: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of useful information bits delivered'),
                      ),
                      jitter: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description('Jitter, in milliseconds'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return the management interface settings for a device',
      operationId: 'getDeviceManagementInterface',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    ddnsHostnames: v.pipe(
                      v.partial(
                        v.object({
                          activeDdnsHostname: v.pipe(
                            v.string(),
                            v.description('Active dynamic DNS hostname.'),
                          ),
                          ddnsHostnameWan1: v.pipe(
                            v.string(),
                            v.description('WAN 1 dynamic DNS hostname.'),
                          ),
                          ddnsHostnameWan2: v.pipe(
                            v.string(),
                            v.description('WAN 2 dynamic DNS hostname.'),
                          ),
                        }),
                      ),
                      v.description('Dynamic DNS hostnames.'),
                    ),
                    wan1: v.pipe(
                      v.partial(
                        v.object({
                          wanEnabled: v.pipe(
                            v.string(),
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
                          staticSubnetMask: v.pipe(
                            v.string(),
                            v.description('The subnet mask for the WAN.'),
                          ),
                          staticGatewayIp: v.pipe(
                            v.string(),
                            v.description('The IP of the gateway on the WAN.'),
                          ),
                          staticDns: v.pipe(
                            v.array(v.string()),
                            v.description('Up to two DNS IPs.'),
                          ),
                          vlan: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                            ),
                          ),
                          vrf: v.pipe(
                            v.nullable(
                              v.partial(
                                v.object({
                                  name: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('The name of the VRF.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'VRF associated with the management interface. If not provided, the default VRF is used.',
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
                            v.string(),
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
                          staticSubnetMask: v.pipe(
                            v.string(),
                            v.description('The subnet mask for the WAN.'),
                          ),
                          staticGatewayIp: v.pipe(
                            v.string(),
                            v.description('The IP of the gateway on the WAN.'),
                          ),
                          staticDns: v.pipe(
                            v.array(v.string()),
                            v.description('Up to two DNS IPs.'),
                          ),
                          vlan: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                            ),
                          ),
                          vrf: v.pipe(
                            v.nullable(
                              v.partial(
                                v.object({
                                  name: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('The name of the VRF.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'VRF associated with the management interface. If not provided, the default VRF is used.',
                            ),
                          ),
                        }),
                      ),
                      v.description('WAN 2 settings (only for MX devices)'),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    ddnsHostnames: v.pipe(
                      v.partial(
                        v.object({
                          activeDdnsHostname: v.pipe(
                            v.string(),
                            v.description('Active dynamic DNS hostname.'),
                          ),
                          ddnsHostnameWan1: v.pipe(
                            v.string(),
                            v.description('WAN 1 dynamic DNS hostname.'),
                          ),
                          ddnsHostnameWan2: v.pipe(
                            v.string(),
                            v.description('WAN 2 dynamic DNS hostname.'),
                          ),
                        }),
                      ),
                      v.description('Dynamic DNS hostnames.'),
                    ),
                    wan1: v.pipe(
                      v.partial(
                        v.object({
                          wanEnabled: v.pipe(
                            v.string(),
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
                          staticSubnetMask: v.pipe(
                            v.string(),
                            v.description('The subnet mask for the WAN.'),
                          ),
                          staticGatewayIp: v.pipe(
                            v.string(),
                            v.description('The IP of the gateway on the WAN.'),
                          ),
                          staticDns: v.pipe(
                            v.array(v.string()),
                            v.description('Up to two DNS IPs.'),
                          ),
                          vlan: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                            ),
                          ),
                          vrf: v.pipe(
                            v.nullable(
                              v.partial(
                                v.object({
                                  name: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('The name of the VRF.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'VRF associated with the management interface. If not provided, the default VRF is used.',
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
                            v.string(),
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
                          staticSubnetMask: v.pipe(
                            v.string(),
                            v.description('The subnet mask for the WAN.'),
                          ),
                          staticGatewayIp: v.pipe(
                            v.string(),
                            v.description('The IP of the gateway on the WAN.'),
                          ),
                          staticDns: v.pipe(
                            v.array(v.string()),
                            v.description('Up to two DNS IPs.'),
                          ),
                          vlan: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description(
                              'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                            ),
                          ),
                          vrf: v.pipe(
                            v.nullable(
                              v.partial(
                                v.object({
                                  name: v.pipe(
                                    v.nullable(v.string()),
                                    v.description('The name of the VRF.'),
                                  ),
                                }),
                              ),
                            ),
                            v.description(
                              'VRF associated with the management interface. If not provided, the default VRF is used.',
                            ),
                          ),
                        }),
                      ),
                      v.description('WAN 2 settings (only for MX devices)'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.description('Shows the success of the reboot')),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.array(
                  v.partial(
                    v.object({
                      commandId: v.pipe(
                        v.string(),
                        v.description('ID to check the status of the command request'),
                      ),
                      createdAt: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Time when the command was triggered'),
                      ),
                      completedAt: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                        v.description('Time when the command was completed'),
                      ),
                      createdBy: v.pipe(
                        v.partial(
                          v.object({
                            adminId: v.pipe(v.string(), v.description('ID of the admin')),
                            name: v.pipe(v.string(), v.description('Name of the admin')),
                            email: v.pipe(v.string(), v.description('Email of the admin')),
                          }),
                        ),
                        v.description('Information about the admin who triggered the command'),
                      ),
                      operation: v.pipe(
                        v.picklist([
                          'cycleDownstreamPower',
                          'disableDownstreamPower',
                          'enableDownstreamPower',
                          'refreshData',
                        ]),
                        v.description('Operation run on the sensor'),
                      ),
                      status: v.pipe(
                        v.picklist(['completed', 'failed', 'in_progress', 'pending']),
                        v.description('Status of the command request'),
                      ),
                      errors: v.pipe(
                        v.array(v.string()),
                        v.description('Array of errors if failed'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Sends a command to a sensor',
      operationId: 'createDeviceSensorCommand',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    commandId: v.pipe(
                      v.string(),
                      v.description('ID to check the status of the command request'),
                    ),
                    createdAt: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Time when the command was triggered'),
                    ),
                    completedAt: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Time when the command was completed'),
                    ),
                    createdBy: v.pipe(
                      v.partial(
                        v.object({
                          adminId: v.pipe(v.string(), v.description('ID of the admin')),
                          name: v.pipe(v.string(), v.description('Name of the admin')),
                          email: v.pipe(v.string(), v.description('Email of the admin')),
                        }),
                      ),
                      v.description('Information about the admin who triggered the command'),
                    ),
                    operation: v.pipe(
                      v.picklist([
                        'cycleDownstreamPower',
                        'disableDownstreamPower',
                        'enableDownstreamPower',
                        'refreshData',
                      ]),
                      v.description('Operation run on the sensor'),
                    ),
                    status: v.pipe(
                      v.picklist(['completed', 'failed', 'in_progress', 'pending']),
                      v.description('Status of the command request'),
                    ),
                    errors: v.pipe(v.array(v.string()), v.description('Array of errors if failed')),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: "Returns information about the command's execution, including the status",
      operationId: 'getDeviceSensorCommand',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    commandId: v.pipe(
                      v.string(),
                      v.description('ID to check the status of the command request'),
                    ),
                    createdAt: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Time when the command was triggered'),
                    ),
                    completedAt: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('Time when the command was completed'),
                    ),
                    createdBy: v.pipe(
                      v.partial(
                        v.object({
                          adminId: v.pipe(v.string(), v.description('ID of the admin')),
                          name: v.pipe(v.string(), v.description('Name of the admin')),
                          email: v.pipe(v.string(), v.description('Email of the admin')),
                        }),
                      ),
                      v.description('Information about the admin who triggered the command'),
                    ),
                    operation: v.pipe(
                      v.picklist([
                        'cycleDownstreamPower',
                        'disableDownstreamPower',
                        'enableDownstreamPower',
                        'refreshData',
                      ]),
                      v.description('Operation run on the sensor'),
                    ),
                    status: v.pipe(
                      v.picklist(['completed', 'failed', 'in_progress', 'pending']),
                      v.description('Status of the command request'),
                    ),
                    errors: v.pipe(v.array(v.string()), v.description('Array of errors if failed')),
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
    validator('param', v.object({ serial: v.string(), commandId: v.string() })),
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
                v.partial(
                  v.object({
                    livestream: v.pipe(
                      v.partial(
                        v.object({
                          relatedDevices: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  serial: v.pipe(
                                    v.string(),
                                    v.description('The serial of the related device'),
                                  ),
                                  productType: v.pipe(
                                    v.picklist(['camera', 'sensor']),
                                    v.description('The product type of the related device'),
                                  ),
                                }),
                              ),
                            ),
                            v.description('An array of the related devices for the role'),
                          ),
                        }),
                      ),
                      v.description(
                        "A role defined between an MT sensor and an MV camera that adds the camera's livestream to the sensor's details page. Snapshots from the camera will also appear in alert notifications that the sensor triggers.",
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    livestream: v.pipe(
                      v.partial(
                        v.object({
                          relatedDevices: v.pipe(
                            v.array(
                              v.partial(
                                v.object({
                                  serial: v.pipe(
                                    v.string(),
                                    v.description('The serial of the related device'),
                                  ),
                                  productType: v.pipe(
                                    v.picklist(['camera', 'sensor']),
                                    v.description('The product type of the related device'),
                                  ),
                                }),
                              ),
                            ),
                            v.description('An array of the related devices for the role'),
                          ),
                        }),
                      ),
                      v.description(
                        "A role defined between an MT sensor and an MV camera that adds the camera's livestream to the sensor's details page. Snapshots from the camera will also appear in alert notifications that the sensor triggers.",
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'List the switch ports for a switch',
      operationId: 'getDeviceSwitchPorts',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.array(
                  v.partial(
                    v.object({
                      portId: v.pipe(
                        v.string(),
                        v.description('The identifier of the switch port.'),
                      ),
                      name: v.pipe(
                        v.string(),
                        v.description(
                          'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
                        ),
                      ),
                      tags: v.pipe(
                        v.array(v.string()),
                        v.description('The list of tags of the switch port.'),
                      ),
                      enabled: v.pipe(v.boolean(), v.description('The status of the switch port.')),
                      poeEnabled: v.pipe(
                        v.boolean(),
                        v.description('The PoE status of the switch port.'),
                      ),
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
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
                        ),
                      ),
                      voiceVlan: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'The voice VLAN of the switch port. Only applicable to access ports.',
                        ),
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
                      linkNegotiationCapabilities: v.pipe(
                        v.array(v.string()),
                        v.description('Available link speeds for the switch port.'),
                      ),
                      portScheduleId: v.pipe(
                        v.string(),
                        v.description(
                          'The ID of the port schedule. A value of null will clear the port schedule.',
                        ),
                      ),
                      schedule: v.pipe(
                        v.partial(
                          v.object({
                            id: v.pipe(v.string(), v.description('The ID of the port schedule.')),
                            name: v.pipe(
                              v.string(),
                              v.description('The name of the port schedule.'),
                            ),
                          }),
                        ),
                        v.description('The port schedule data.'),
                      ),
                      udld: v.pipe(
                        v.picklist(['Alert only', 'Disabled', 'Enforce', 'N/A']),
                        v.description(
                          'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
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
                        v.pipe(v.number(), v.integer()),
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
                        v.string(),
                        v.description(
                          'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
                        ),
                      ),
                      adaptivePolicyGroup: v.pipe(
                        v.partial(
                          v.object({
                            id: v.pipe(
                              v.string(),
                              v.description('The ID of the adaptive policy group.'),
                            ),
                            name: v.pipe(
                              v.string(),
                              v.description('The name of the adaptive policy group.'),
                            ),
                          }),
                        ),
                        v.description('The adaptive policy group data of the port.'),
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
                              v.string(),
                              v.description(
                                "When enabled, the ID of the port profile used to override the port's configuration.",
                              ),
                            ),
                            iname: v.pipe(
                              v.string(),
                              v.description('When enabled, the IName of the profile.'),
                            ),
                          }),
                        ),
                        v.description('Profile attributes'),
                      ),
                      module: v.pipe(
                        v.partial(
                          v.object({
                            model: v.pipe(
                              v.string(),
                              v.description('The model of the expansion module.'),
                            ),
                            serial: v.pipe(v.string(), v.description('The serial of the module.')),
                            slot: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The slot number of the module.'),
                            ),
                          }),
                        ),
                        v.description('Expansion module'),
                      ),
                      mirror: v.pipe(
                        v.partial(
                          v.object({
                            mode: v.pipe(
                              v.picklist([
                                'Destination port',
                                'Not mirroring traffic',
                                'Source port',
                              ]),
                              v.description(
                                "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
                              ),
                            ),
                          }),
                        ),
                        v.description('Port mirror'),
                      ),
                      dot3az: v.pipe(
                        v.partial(
                          v.object({
                            enabled: v.pipe(
                              v.boolean(),
                              v.description(
                                'The Energy Efficient Ethernet status of the switch port.',
                              ),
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
                        v.description(
                          'High speed port enablement settings for a high-speed logical port.',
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    ports: v.pipe(v.array(v.string()), v.description('List of switch ports')),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return the status for all the ports of a switch',
      operationId: 'getDeviceSwitchPortsStatuses',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.array(
                  v.partial(
                    v.object({
                      portId: v.pipe(
                        v.string(),
                        v.description(
                          'The string identifier of this port on the switch. This is commonly just the port number but may contain additional identifying information such as the slot and module-type if the port is located on a port module.',
                        ),
                      ),
                      enabled: v.pipe(
                        v.boolean(),
                        v.description('Whether the port is configured to be enabled.'),
                      ),
                      status: v.pipe(
                        v.picklist(['Connected', 'Disabled', 'Disconnected']),
                        v.description('The current connection status of the port.'),
                      ),
                      isUplink: v.pipe(
                        v.boolean(),
                        v.description("Whether the port is the switch's uplink."),
                      ),
                      errors: v.pipe(
                        v.array(v.string()),
                        v.description('All errors present on the port.'),
                      ),
                      warnings: v.pipe(
                        v.array(v.string()),
                        v.description('All warnings present on the port.'),
                      ),
                      speed: v.pipe(
                        v.picklist([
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
                        ]),
                        v.description(
                          'The current data transfer rate which the port is operating at.',
                        ),
                      ),
                      duplex: v.pipe(
                        v.picklist(['', 'full', 'half']),
                        v.description('The current duplex of a connected port.'),
                      ),
                      spanningTree: v.pipe(
                        v.partial(
                          v.object({
                            statuses: v.pipe(
                              v.array(v.string()),
                              v.description(
                                'The current Spanning Tree Protocol statuses of the port.',
                              ),
                            ),
                          }),
                        ),
                        v.description(
                          'The Spanning Tree Protocol (STP) information of the connected device.',
                        ),
                      ),
                      poe: v.pipe(
                        v.partial(
                          v.object({
                            isAllocated: v.pipe(
                              v.boolean(),
                              v.description('Whether the port is drawing power'),
                            ),
                          }),
                        ),
                        v.description('PoE status of the port.'),
                      ),
                      usageInKb: v.pipe(
                        v.partial(
                          v.object({
                            total: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'The total amount of data sent and received (in kilobytes).',
                              ),
                            ),
                            sent: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The amount of data sent (in kilobytes).'),
                            ),
                            recv: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('The amount of data received (in kilobytes).'),
                            ),
                          }),
                        ),
                        v.description(
                          'A breakdown of how many kilobytes have passed through this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
                        ),
                      ),
                      cdp: v.pipe(
                        v.partial(
                          v.object({
                            systemName: v.pipe(v.string(), v.description('The system name.')),
                            platform: v.pipe(
                              v.string(),
                              v.description('Identifies the hardware platform of the device.'),
                            ),
                            deviceId: v.pipe(
                              v.string(),
                              v.description('Identifies the device name.'),
                            ),
                            portId: v.pipe(
                              v.string(),
                              v.description(
                                'Identifies the port from which the CDP packet was sent.',
                              ),
                            ),
                            nativeVlan: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Indicates, per interface, the assumed VLAN for untagged packets on the interface.',
                              ),
                            ),
                            address: v.pipe(
                              v.string(),
                              v.description(
                                'Contains network addresses of both receiving and sending devices.',
                              ),
                            ),
                            managementAddress: v.pipe(
                              v.string(),
                              v.description("The device's management IP."),
                            ),
                            version: v.pipe(
                              v.string(),
                              v.description('Contains the device software release information.'),
                            ),
                            vtpManagementDomain: v.pipe(
                              v.string(),
                              v.description(
                                'Advertises the configured VLAN Trunking Protocl (VTP)-management-domain name of the system.',
                              ),
                            ),
                            capabilities: v.pipe(
                              v.string(),
                              v.description(
                                'Identifies the device type, which indicates the functional capabilities of the device.',
                              ),
                            ),
                          }),
                        ),
                        v.description(
                          'The Cisco Discovery Protocol (CDP) information of the connected device.',
                        ),
                      ),
                      lldp: v.pipe(
                        v.partial(
                          v.object({
                            systemName: v.pipe(
                              v.string(),
                              v.description("The device's system name."),
                            ),
                            systemDescription: v.pipe(
                              v.string(),
                              v.description("The device's system description."),
                            ),
                            chassisId: v.pipe(
                              v.string(),
                              v.description("The device's chassis ID."),
                            ),
                            portId: v.pipe(
                              v.string(),
                              v.description(
                                'Identifies the port from which the LLDP packet was sent',
                              ),
                            ),
                            managementVlan: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description("The device's management VLAN."),
                            ),
                            portVlan: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description("The port's VLAN."),
                            ),
                            managementAddress: v.pipe(
                              v.string(),
                              v.description("The device's management IP."),
                            ),
                            portDescription: v.pipe(
                              v.string(),
                              v.description(
                                'Description of the port from which the LLDP packet was sent.',
                              ),
                            ),
                            systemCapabilities: v.pipe(
                              v.string(),
                              v.description(
                                'Identifies the device type, which indicates the functional capabilities of the device.',
                              ),
                            ),
                          }),
                        ),
                        v.description(
                          'The Link Layer Discovery Protocol (LLDP) information of the connected device.',
                        ),
                      ),
                      clientCount: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('The number of clients connected through this port.'),
                      ),
                      powerUsageInWh: v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'How much power (in watt-hours) has been delivered by this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
                        ),
                      ),
                      trafficInKbps: v.pipe(
                        v.partial(
                          v.object({
                            total: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description(
                                'The average speed of the data sent and received (in kilobits-per-second).',
                              ),
                            ),
                            sent: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description(
                                'The average speed of the data sent (in kilobits-per-second).',
                              ),
                            ),
                            recv: v.pipe(
                              v.pipe(
                                v.number(),
                                v.minValue(-3.4028234663852886e38),
                                v.maxValue(3.4028234663852886e38),
                              ),
                              v.description(
                                'The average speed of the data received (in kilobits-per-second).',
                              ),
                            ),
                          }),
                        ),
                        v.description(
                          'A breakdown of the average speed of data that has passed through this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
                        ),
                      ),
                      securePort: v.pipe(
                        v.partial(
                          v.object({
                            enabled: v.pipe(
                              v.boolean(),
                              v.description('Whether Secure Port is turned on for this port.'),
                            ),
                            active: v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether Secure Port is currently active for this port.',
                              ),
                            ),
                            authenticationStatus: v.pipe(
                              v.picklist([
                                'Authentication failure',
                                'Authentication in progress',
                                'Authentication successful',
                                'Authentication timed out',
                                'Disabled',
                                'Enabled',
                              ]),
                              v.description('The current Secure Port status.'),
                            ),
                            configOverrides: v.pipe(
                              v.partial(
                                v.object({
                                  type: v.pipe(
                                    v.picklist([
                                      'access',
                                      'dad',
                                      'routed',
                                      'stack',
                                      'svl',
                                      'trunk',
                                    ]),
                                    v.description(
                                      "The type of the  ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
                                    ),
                                  ),
                                  vlan: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'The VLAN of the . For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
                                    ),
                                  ),
                                  voiceVlan: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'The voice VLAN of the . Only applicable to access ports.',
                                    ),
                                  ),
                                  allowedVlans: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The VLANs allowed on the . Only applicable to trunk ports.',
                                    ),
                                  ),
                                }),
                              ),
                              v.description(
                                'The configuration overrides applied to this port when Secure Port is active.',
                              ),
                            ),
                          }),
                        ),
                        v.description('The Secure Port status of the port.'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return the packet counters for all the ports of a switch',
      operationId: 'getDeviceSwitchPortsStatusesPackets',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.array(
                  v.partial(
                    v.object({
                      portId: v.pipe(
                        v.string(),
                        v.description(
                          'The string identifier of this port on the switch. This is commonly just the port number but may contain additional identifying information such as the slot and module-type if the port is located on a port module.',
                        ),
                      ),
                      packets: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              desc: v.pipe(
                                v.string(),
                                v.description('The type of packets being counted.'),
                              ),
                              total: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('The total count of sent and received packets.'),
                              ),
                              sent: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'The total count of packets sent by the switch during the timespan.',
                                ),
                              ),
                              recv: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'The total count of packets received by the switch during the timespan.',
                                ),
                              ),
                              ratePerSec: v.pipe(
                                v.partial(
                                  v.object({
                                    total: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'The rate of all packets sent and received during the timespan',
                                      ),
                                    ),
                                    sent: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description('The rate of packets sent during the timespan'),
                                    ),
                                    recv: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'The rate of packets received during the timespan',
                                      ),
                                    ),
                                  }),
                                ),
                                v.description('Packet rates measured in packets per second.'),
                              ),
                            }),
                          ),
                        ),
                        v.description(
                          'The packet counts on the switch. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return a switch port',
      operationId: 'getDeviceSwitchPort',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    portId: v.pipe(v.string(), v.description('The identifier of the switch port.')),
                    name: v.pipe(
                      v.string(),
                      v.description(
                        'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
                      ),
                    ),
                    tags: v.pipe(
                      v.array(v.string()),
                      v.description('The list of tags of the switch port.'),
                    ),
                    enabled: v.pipe(v.boolean(), v.description('The status of the switch port.')),
                    poeEnabled: v.pipe(
                      v.boolean(),
                      v.description('The PoE status of the switch port.'),
                    ),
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
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
                      ),
                    ),
                    voiceVlan: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The voice VLAN of the switch port. Only applicable to access ports.',
                      ),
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
                    linkNegotiationCapabilities: v.pipe(
                      v.array(v.string()),
                      v.description('Available link speeds for the switch port.'),
                    ),
                    portScheduleId: v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the port schedule. A value of null will clear the port schedule.',
                      ),
                    ),
                    schedule: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(v.string(), v.description('The ID of the port schedule.')),
                          name: v.pipe(v.string(), v.description('The name of the port schedule.')),
                        }),
                      ),
                      v.description('The port schedule data.'),
                    ),
                    udld: v.pipe(
                      v.picklist(['Alert only', 'Disabled', 'Enforce', 'N/A']),
                      v.description(
                        'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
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
                      v.pipe(v.number(), v.integer()),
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
                      v.string(),
                      v.description(
                        'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
                      ),
                    ),
                    adaptivePolicyGroup: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('The ID of the adaptive policy group.'),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('The name of the adaptive policy group.'),
                          ),
                        }),
                      ),
                      v.description('The adaptive policy group data of the port.'),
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
                            v.string(),
                            v.description(
                              "When enabled, the ID of the port profile used to override the port's configuration.",
                            ),
                          ),
                          iname: v.pipe(
                            v.string(),
                            v.description('When enabled, the IName of the profile.'),
                          ),
                        }),
                      ),
                      v.description('Profile attributes'),
                    ),
                    module: v.pipe(
                      v.partial(
                        v.object({
                          model: v.pipe(
                            v.string(),
                            v.description('The model of the expansion module.'),
                          ),
                          serial: v.pipe(v.string(), v.description('The serial of the module.')),
                          slot: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The slot number of the module.'),
                          ),
                        }),
                      ),
                      v.description('Expansion module'),
                    ),
                    mirror: v.pipe(
                      v.partial(
                        v.object({
                          mode: v.pipe(
                            v.picklist([
                              'Destination port',
                              'Not mirroring traffic',
                              'Source port',
                            ]),
                            v.description(
                              "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
                            ),
                          ),
                        }),
                      ),
                      v.description('Port mirror'),
                    ),
                    dot3az: v.pipe(
                      v.partial(
                        v.object({
                          enabled: v.pipe(
                            v.boolean(),
                            v.description(
                              'The Energy Efficient Ethernet status of the switch port.',
                            ),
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
                      v.description(
                        'High speed port enablement settings for a high-speed logical port.',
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
    validator('param', v.object({ serial: v.string(), portId: v.string() })),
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
                v.partial(
                  v.object({
                    portId: v.pipe(v.string(), v.description('The identifier of the switch port.')),
                    name: v.pipe(
                      v.string(),
                      v.description(
                        'The name of the switch port. Dashboard displays this value as the port description. For Cisco Catalyst switches running IOS XE, it corresponds to the configured interface description.',
                      ),
                    ),
                    tags: v.pipe(
                      v.array(v.string()),
                      v.description('The list of tags of the switch port.'),
                    ),
                    enabled: v.pipe(v.boolean(), v.description('The status of the switch port.')),
                    poeEnabled: v.pipe(
                      v.boolean(),
                      v.description('The PoE status of the switch port.'),
                    ),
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
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
                      ),
                    ),
                    voiceVlan: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        'The voice VLAN of the switch port. Only applicable to access ports.',
                      ),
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
                    linkNegotiationCapabilities: v.pipe(
                      v.array(v.string()),
                      v.description('Available link speeds for the switch port.'),
                    ),
                    portScheduleId: v.pipe(
                      v.string(),
                      v.description(
                        'The ID of the port schedule. A value of null will clear the port schedule.',
                      ),
                    ),
                    schedule: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(v.string(), v.description('The ID of the port schedule.')),
                          name: v.pipe(v.string(), v.description('The name of the port schedule.')),
                        }),
                      ),
                      v.description('The port schedule data.'),
                    ),
                    udld: v.pipe(
                      v.picklist(['Alert only', 'Disabled', 'Enforce', 'N/A']),
                      v.description(
                        'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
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
                      v.pipe(v.number(), v.integer()),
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
                      v.string(),
                      v.description(
                        'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
                      ),
                    ),
                    adaptivePolicyGroup: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.string(),
                            v.description('The ID of the adaptive policy group.'),
                          ),
                          name: v.pipe(
                            v.string(),
                            v.description('The name of the adaptive policy group.'),
                          ),
                        }),
                      ),
                      v.description('The adaptive policy group data of the port.'),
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
                            v.string(),
                            v.description(
                              "When enabled, the ID of the port profile used to override the port's configuration.",
                            ),
                          ),
                          iname: v.pipe(
                            v.string(),
                            v.description('When enabled, the IName of the profile.'),
                          ),
                        }),
                      ),
                      v.description('Profile attributes'),
                    ),
                    module: v.pipe(
                      v.partial(
                        v.object({
                          model: v.pipe(
                            v.string(),
                            v.description('The model of the expansion module.'),
                          ),
                          serial: v.pipe(v.string(), v.description('The serial of the module.')),
                          slot: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The slot number of the module.'),
                          ),
                        }),
                      ),
                      v.description('Expansion module'),
                    ),
                    mirror: v.pipe(
                      v.partial(
                        v.object({
                          mode: v.pipe(
                            v.picklist([
                              'Destination port',
                              'Not mirroring traffic',
                              'Source port',
                            ]),
                            v.description(
                              "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
                            ),
                          ),
                        }),
                      ),
                      v.description('Port mirror'),
                    ),
                    dot3az: v.pipe(
                      v.partial(
                        v.object({
                          enabled: v.pipe(
                            v.boolean(),
                            v.description(
                              'The Energy Efficient Ethernet status of the switch port.',
                            ),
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
                      v.description(
                        'High speed port enablement settings for a high-speed logical port.',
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
    validator('param', v.object({ serial: v.string(), portId: v.string() })),
    validator(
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
                v.array(
                  v.partial(
                    v.object({
                      interfaceId: v.pipe(v.string(), v.description('The ID')),
                      name: v.pipe(v.string(), v.description('The name')),
                      mode: v.pipe(
                        v.picklist(['loopback', 'oob_management', 'routed', 'vlan']),
                        v.description('The mode'),
                      ),
                      subnet: v.pipe(v.string(), v.description('IPv4 subnet')),
                      interfaceIp: v.pipe(v.string(), v.description('IPv4 address')),
                      mtu: v.pipe(v.pipe(v.number(), v.integer()), v.description('Interface MTU')),
                      serial: v.pipe(v.string(), v.description('Device serial')),
                      switchPortId: v.pipe(
                        v.string(),
                        v.description('Switch Port ID when in Routed mode'),
                      ),
                      multicastRouting: v.pipe(
                        v.string(),
                        v.description('Multicast routing status'),
                      ),
                      vlanId: v.pipe(v.pipe(v.number(), v.integer()), v.description('VLAN ID')),
                      uplinkV4: v.pipe(
                        v.boolean(),
                        v.description('When true, this interface is used as static IPv4 uplink'),
                      ),
                      uplinkV6: v.pipe(
                        v.boolean(),
                        v.description('When true, this interface is used as static IPv6 uplink'),
                      ),
                      ospfSettings: v.pipe(
                        v.partial(
                          v.object({
                            area: v.pipe(v.string(), v.description('Area ID')),
                            cost: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('OSPF Cost'),
                            ),
                            isPassiveEnabled: v.pipe(
                              v.boolean(),
                              v.description(
                                "Disable sending Hello packets on this interface's IPv4 area",
                              ),
                            ),
                            networkType: v.pipe(
                              v.picklist(['broadcast', 'point-to-point']),
                              v.description('OSPF network type'),
                            ),
                          }),
                        ),
                        v.description('IPv4 OSPF Settings'),
                      ),
                      ospfV3: v.pipe(
                        v.partial(
                          v.object({
                            area: v.pipe(v.string(), v.description('Area ID')),
                            cost: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('OSPF Cost'),
                            ),
                            isPassiveEnabled: v.pipe(
                              v.boolean(),
                              v.description(
                                "Disable sending Hello packets on this interface's IPv6 area",
                              ),
                            ),
                            networkType: v.pipe(
                              v.picklist(['broadcast', 'point-to-point']),
                              v.description('OSPFv3 network type'),
                            ),
                          }),
                        ),
                        v.description('IPv6 OSPF Settings'),
                      ),
                      ipv6: v.pipe(
                        v.partial(
                          v.object({
                            assignmentMode: v.pipe(v.string(), v.description('Assignment mode')),
                            address: v.pipe(v.string(), v.description('IPv6 address')),
                            prefix: v.pipe(v.string(), v.description('IPv6 subnet')),
                            gateway: v.pipe(v.string(), v.description('IPv6 gateway')),
                          }),
                        ),
                        v.description('IPv6 addressing'),
                      ),
                      vrf: v.pipe(
                        v.partial(
                          v.object({
                            name: v.pipe(
                              v.string(),
                              v.description('The name of the VRF this interface belongs to'),
                            ),
                          }),
                        ),
                        v.description(
                          'VRF settings. Included on networks with IOS XE 17.18 or higher',
                        ),
                      ),
                      loopback: v.pipe(v.object({}), v.description('Loopback Interface settings')),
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
                      defaultGateway: v.pipe(v.string(), v.description('IPv4 default gateway')),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Create a layer 3 interface for a switch',
      operationId: 'createDeviceSwitchRoutingInterface',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    interfaceId: v.pipe(v.string(), v.description('The ID')),
                    name: v.pipe(v.string(), v.description('The name')),
                    mode: v.pipe(
                      v.picklist(['loopback', 'oob_management', 'routed', 'vlan']),
                      v.description('The mode'),
                    ),
                    subnet: v.pipe(v.string(), v.description('IPv4 subnet')),
                    interfaceIp: v.pipe(v.string(), v.description('IPv4 address')),
                    mtu: v.pipe(v.pipe(v.number(), v.integer()), v.description('Interface MTU')),
                    serial: v.pipe(v.string(), v.description('Device serial')),
                    switchPortId: v.pipe(
                      v.string(),
                      v.description('Switch Port ID when in Routed mode'),
                    ),
                    multicastRouting: v.pipe(v.string(), v.description('Multicast routing status')),
                    vlanId: v.pipe(v.pipe(v.number(), v.integer()), v.description('VLAN ID')),
                    uplinkV4: v.pipe(
                      v.boolean(),
                      v.description('When true, this interface is used as static IPv4 uplink'),
                    ),
                    uplinkV6: v.pipe(
                      v.boolean(),
                      v.description('When true, this interface is used as static IPv6 uplink'),
                    ),
                    ospfSettings: v.pipe(
                      v.partial(
                        v.object({
                          area: v.pipe(v.string(), v.description('Area ID')),
                          cost: v.pipe(v.pipe(v.number(), v.integer()), v.description('OSPF Cost')),
                          isPassiveEnabled: v.pipe(
                            v.boolean(),
                            v.description(
                              "Disable sending Hello packets on this interface's IPv4 area",
                            ),
                          ),
                          networkType: v.pipe(
                            v.picklist(['broadcast', 'point-to-point']),
                            v.description('OSPF network type'),
                          ),
                        }),
                      ),
                      v.description('IPv4 OSPF Settings'),
                    ),
                    ospfV3: v.pipe(
                      v.partial(
                        v.object({
                          area: v.pipe(v.string(), v.description('Area ID')),
                          cost: v.pipe(v.pipe(v.number(), v.integer()), v.description('OSPF Cost')),
                          isPassiveEnabled: v.pipe(
                            v.boolean(),
                            v.description(
                              "Disable sending Hello packets on this interface's IPv6 area",
                            ),
                          ),
                          networkType: v.pipe(
                            v.picklist(['broadcast', 'point-to-point']),
                            v.description('OSPFv3 network type'),
                          ),
                        }),
                      ),
                      v.description('IPv6 OSPF Settings'),
                    ),
                    ipv6: v.pipe(
                      v.partial(
                        v.object({
                          assignmentMode: v.pipe(v.string(), v.description('Assignment mode')),
                          address: v.pipe(v.string(), v.description('IPv6 address')),
                          prefix: v.pipe(v.string(), v.description('IPv6 subnet')),
                          gateway: v.pipe(v.string(), v.description('IPv6 gateway')),
                        }),
                      ),
                      v.description('IPv6 addressing'),
                    ),
                    vrf: v.pipe(
                      v.partial(
                        v.object({
                          name: v.pipe(
                            v.string(),
                            v.description('The name of the VRF this interface belongs to'),
                          ),
                        }),
                      ),
                      v.description(
                        'VRF settings. Included on networks with IOS XE 17.18 or higher',
                      ),
                    ),
                    loopback: v.pipe(v.object({}), v.description('Loopback Interface settings')),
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
                    defaultGateway: v.pipe(v.string(), v.description('IPv4 default gateway')),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return a layer 3 interface for a switch',
      operationId: 'getDeviceSwitchRoutingInterface',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    interfaceId: v.pipe(v.string(), v.description('The ID')),
                    name: v.pipe(v.string(), v.description('The name')),
                    mode: v.pipe(
                      v.picklist(['loopback', 'oob_management', 'routed', 'vlan']),
                      v.description('The mode'),
                    ),
                    subnet: v.pipe(v.string(), v.description('IPv4 subnet')),
                    interfaceIp: v.pipe(v.string(), v.description('IPv4 address')),
                    mtu: v.pipe(v.pipe(v.number(), v.integer()), v.description('Interface MTU')),
                    serial: v.pipe(v.string(), v.description('Device serial')),
                    switchPortId: v.pipe(
                      v.string(),
                      v.description('Switch Port ID when in Routed mode'),
                    ),
                    multicastRouting: v.pipe(v.string(), v.description('Multicast routing status')),
                    vlanId: v.pipe(v.pipe(v.number(), v.integer()), v.description('VLAN ID')),
                    uplinkV4: v.pipe(
                      v.boolean(),
                      v.description('When true, this interface is used as static IPv4 uplink'),
                    ),
                    uplinkV6: v.pipe(
                      v.boolean(),
                      v.description('When true, this interface is used as static IPv6 uplink'),
                    ),
                    ospfSettings: v.pipe(
                      v.partial(
                        v.object({
                          area: v.pipe(v.string(), v.description('Area ID')),
                          cost: v.pipe(v.pipe(v.number(), v.integer()), v.description('OSPF Cost')),
                          isPassiveEnabled: v.pipe(
                            v.boolean(),
                            v.description(
                              "Disable sending Hello packets on this interface's IPv4 area",
                            ),
                          ),
                          networkType: v.pipe(
                            v.picklist(['broadcast', 'point-to-point']),
                            v.description('OSPF network type'),
                          ),
                        }),
                      ),
                      v.description('IPv4 OSPF Settings'),
                    ),
                    ospfV3: v.pipe(
                      v.partial(
                        v.object({
                          area: v.pipe(v.string(), v.description('Area ID')),
                          cost: v.pipe(v.pipe(v.number(), v.integer()), v.description('OSPF Cost')),
                          isPassiveEnabled: v.pipe(
                            v.boolean(),
                            v.description(
                              "Disable sending Hello packets on this interface's IPv6 area",
                            ),
                          ),
                          networkType: v.pipe(
                            v.picklist(['broadcast', 'point-to-point']),
                            v.description('OSPFv3 network type'),
                          ),
                        }),
                      ),
                      v.description('IPv6 OSPF Settings'),
                    ),
                    ipv6: v.pipe(
                      v.partial(
                        v.object({
                          assignmentMode: v.pipe(v.string(), v.description('Assignment mode')),
                          address: v.pipe(v.string(), v.description('IPv6 address')),
                          prefix: v.pipe(v.string(), v.description('IPv6 subnet')),
                          gateway: v.pipe(v.string(), v.description('IPv6 gateway')),
                        }),
                      ),
                      v.description('IPv6 addressing'),
                    ),
                    vrf: v.pipe(
                      v.partial(
                        v.object({
                          name: v.pipe(
                            v.string(),
                            v.description('The name of the VRF this interface belongs to'),
                          ),
                        }),
                      ),
                      v.description(
                        'VRF settings. Included on networks with IOS XE 17.18 or higher',
                      ),
                    ),
                    loopback: v.pipe(v.object({}), v.description('Loopback Interface settings')),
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
                    defaultGateway: v.pipe(v.string(), v.description('IPv4 default gateway')),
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
    validator('param', v.object({ serial: v.string(), interfaceId: v.string() })),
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
                v.partial(
                  v.object({
                    interfaceId: v.pipe(v.string(), v.description('The ID')),
                    name: v.pipe(v.string(), v.description('The name')),
                    mode: v.pipe(
                      v.picklist(['loopback', 'oob_management', 'routed', 'vlan']),
                      v.description('The mode'),
                    ),
                    subnet: v.pipe(v.string(), v.description('IPv4 subnet')),
                    interfaceIp: v.pipe(v.string(), v.description('IPv4 address')),
                    mtu: v.pipe(v.pipe(v.number(), v.integer()), v.description('Interface MTU')),
                    serial: v.pipe(v.string(), v.description('Device serial')),
                    switchPortId: v.pipe(
                      v.string(),
                      v.description('Switch Port ID when in Routed mode'),
                    ),
                    multicastRouting: v.pipe(v.string(), v.description('Multicast routing status')),
                    vlanId: v.pipe(v.pipe(v.number(), v.integer()), v.description('VLAN ID')),
                    uplinkV4: v.pipe(
                      v.boolean(),
                      v.description('When true, this interface is used as static IPv4 uplink'),
                    ),
                    uplinkV6: v.pipe(
                      v.boolean(),
                      v.description('When true, this interface is used as static IPv6 uplink'),
                    ),
                    ospfSettings: v.pipe(
                      v.partial(
                        v.object({
                          area: v.pipe(v.string(), v.description('Area ID')),
                          cost: v.pipe(v.pipe(v.number(), v.integer()), v.description('OSPF Cost')),
                          isPassiveEnabled: v.pipe(
                            v.boolean(),
                            v.description(
                              "Disable sending Hello packets on this interface's IPv4 area",
                            ),
                          ),
                          networkType: v.pipe(
                            v.picklist(['broadcast', 'point-to-point']),
                            v.description('OSPF network type'),
                          ),
                        }),
                      ),
                      v.description('IPv4 OSPF Settings'),
                    ),
                    ospfV3: v.pipe(
                      v.partial(
                        v.object({
                          area: v.pipe(v.string(), v.description('Area ID')),
                          cost: v.pipe(v.pipe(v.number(), v.integer()), v.description('OSPF Cost')),
                          isPassiveEnabled: v.pipe(
                            v.boolean(),
                            v.description(
                              "Disable sending Hello packets on this interface's IPv6 area",
                            ),
                          ),
                          networkType: v.pipe(
                            v.picklist(['broadcast', 'point-to-point']),
                            v.description('OSPFv3 network type'),
                          ),
                        }),
                      ),
                      v.description('IPv6 OSPF Settings'),
                    ),
                    ipv6: v.pipe(
                      v.partial(
                        v.object({
                          assignmentMode: v.pipe(v.string(), v.description('Assignment mode')),
                          address: v.pipe(v.string(), v.description('IPv6 address')),
                          prefix: v.pipe(v.string(), v.description('IPv6 subnet')),
                          gateway: v.pipe(v.string(), v.description('IPv6 gateway')),
                        }),
                      ),
                      v.description('IPv6 addressing'),
                    ),
                    vrf: v.pipe(
                      v.partial(
                        v.object({
                          name: v.pipe(
                            v.string(),
                            v.description('The name of the VRF this interface belongs to'),
                          ),
                        }),
                      ),
                      v.description(
                        'VRF settings. Included on networks with IOS XE 17.18 or higher',
                      ),
                    ),
                    loopback: v.pipe(v.object({}), v.description('Loopback Interface settings')),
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
                    defaultGateway: v.pipe(v.string(), v.description('IPv4 default gateway')),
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
    validator('param', v.object({ serial: v.string(), interfaceId: v.string() })),
    validator(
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
    describeRoute({
      description: 'Delete a layer 3 interface from the switch',
      operationId: 'deleteDeviceSwitchRoutingInterface',
      responses: { '204': { description: 'Successful operation' } },
      security: [{ oauth2: ['switch:config:write'] }],
      summary: 'Delete a layer 3 interface from the switch',
      tags: ['switch', 'configure', 'routing', 'interfaces'],
    }),
    validator('param', v.object({ serial: v.string(), interfaceId: v.string() })),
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
                v.partial(
                  v.object({
                    dhcpMode: v.pipe(
                      v.string(),
                      v.description(
                        "The DHCP mode options for the switch stack interface ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
                      ),
                    ),
                    dhcpRelayServerIps: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'The DHCP relay server IPs to which DHCP packets would get relayed for the switch stack interface',
                      ),
                    ),
                    dhcpLeaseTime: v.pipe(
                      v.string(),
                      v.description(
                        "The DHCP lease time config for the dhcp server running on the switch stack interface ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
                      ),
                    ),
                    dnsNameserversOption: v.pipe(
                      v.string(),
                      v.description(
                        "The DHCP name server option for the dhcp server running on the switch stack interface ('googlePublicDns', 'openDns' or 'custom')",
                      ),
                    ),
                    dnsCustomNameservers: v.pipe(
                      v.array(v.string()),
                      v.description(
                        "The DHCP name server IPs when DHCP name server option is 'custom'",
                      ),
                    ),
                    bootOptionsEnabled: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch stack interface',
                      ),
                    ),
                    bootNextServer: v.pipe(
                      v.string(),
                      v.description(
                        'The PXE boot server IP for the DHCP server running on the switch stack interface',
                      ),
                    ),
                    bootFileName: v.pipe(
                      v.string(),
                      v.description(
                        'The PXE boot server file name for the DHCP server running on the switch stack interface',
                      ),
                    ),
                    dhcpOptions: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            code: v.pipe(
                              v.string(),
                              v.description(
                                'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
                              ),
                            ),
                            type: v.pipe(
                              v.string(),
                              v.description(
                                "The type of the DHCP option which should be one of ('text', 'ip', 'integer' or 'hex')",
                              ),
                            ),
                            value: v.pipe(
                              v.string(),
                              v.description('The value of the DHCP option'),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch stack interface',
                      ),
                    ),
                    reservedIpRanges: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            start: v.pipe(
                              v.string(),
                              v.description('The starting IP address of the reserved IP range'),
                            ),
                            end: v.pipe(
                              v.string(),
                              v.description('The ending IP address of the reserved IP range'),
                            ),
                            comment: v.pipe(
                              v.string(),
                              v.description('The comment for the reserved IP range'),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
                      ),
                    ),
                    fixedIpAssignments: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            name: v.pipe(
                              v.string(),
                              v.description('The name of the client which has fixed IP address'),
                            ),
                            mac: v.pipe(
                              v.string(),
                              v.description(
                                'The MAC address of the client which has fixed IP address',
                              ),
                            ),
                            ip: v.pipe(
                              v.string(),
                              v.description(
                                'The IP address of the client which has fixed IP address assigned to it',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
                      ),
                    ),
                    dhcpDefaultRouterIps: v.pipe(
                      v.string(),
                      v.description(
                        'The DHCP default router IPs for the DHCP server running on the switch stack interface',
                      ),
                    ),
                    dhcpDomainName: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The DHCP domain name for the DHCP server running on the switch stack interface',
                      ),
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
    validator('param', v.object({ serial: v.string(), interfaceId: v.string() })),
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
                v.partial(
                  v.object({
                    dhcpMode: v.pipe(
                      v.string(),
                      v.description(
                        "The DHCP mode options for the switch stack interface ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
                      ),
                    ),
                    dhcpRelayServerIps: v.pipe(
                      v.array(v.string()),
                      v.description(
                        'The DHCP relay server IPs to which DHCP packets would get relayed for the switch stack interface',
                      ),
                    ),
                    dhcpLeaseTime: v.pipe(
                      v.string(),
                      v.description(
                        "The DHCP lease time config for the dhcp server running on the switch stack interface ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
                      ),
                    ),
                    dnsNameserversOption: v.pipe(
                      v.string(),
                      v.description(
                        "The DHCP name server option for the dhcp server running on the switch stack interface ('googlePublicDns', 'openDns' or 'custom')",
                      ),
                    ),
                    dnsCustomNameservers: v.pipe(
                      v.array(v.string()),
                      v.description(
                        "The DHCP name server IPs when DHCP name server option is 'custom'",
                      ),
                    ),
                    bootOptionsEnabled: v.pipe(
                      v.boolean(),
                      v.description(
                        'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch stack interface',
                      ),
                    ),
                    bootNextServer: v.pipe(
                      v.string(),
                      v.description(
                        'The PXE boot server IP for the DHCP server running on the switch stack interface',
                      ),
                    ),
                    bootFileName: v.pipe(
                      v.string(),
                      v.description(
                        'The PXE boot server file name for the DHCP server running on the switch stack interface',
                      ),
                    ),
                    dhcpOptions: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            code: v.pipe(
                              v.string(),
                              v.description(
                                'The code for DHCP option which should be from 2 to 254, excluding option 53 (reserved for DHCP Message Type)',
                              ),
                            ),
                            type: v.pipe(
                              v.string(),
                              v.description(
                                "The type of the DHCP option which should be one of ('text', 'ip', 'integer' or 'hex')",
                              ),
                            ),
                            value: v.pipe(
                              v.string(),
                              v.description('The value of the DHCP option'),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch stack interface',
                      ),
                    ),
                    reservedIpRanges: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            start: v.pipe(
                              v.string(),
                              v.description('The starting IP address of the reserved IP range'),
                            ),
                            end: v.pipe(
                              v.string(),
                              v.description('The ending IP address of the reserved IP range'),
                            ),
                            comment: v.pipe(
                              v.string(),
                              v.description('The comment for the reserved IP range'),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
                      ),
                    ),
                    fixedIpAssignments: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            name: v.pipe(
                              v.string(),
                              v.description('The name of the client which has fixed IP address'),
                            ),
                            mac: v.pipe(
                              v.string(),
                              v.description(
                                'The MAC address of the client which has fixed IP address',
                              ),
                            ),
                            ip: v.pipe(
                              v.string(),
                              v.description(
                                'The IP address of the client which has fixed IP address assigned to it',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description(
                        'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
                      ),
                    ),
                    dhcpDefaultRouterIps: v.pipe(
                      v.string(),
                      v.description(
                        'The DHCP default router IPs for the DHCP server running on the switch stack interface',
                      ),
                    ),
                    dhcpDomainName: v.pipe(
                      v.nullable(v.string()),
                      v.description(
                        'The DHCP domain name for the DHCP server running on the switch stack interface',
                      ),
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
    validator('param', v.object({ serial: v.string(), interfaceId: v.string() })),
    validator(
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
    describeRoute({
      description: 'List layer 3 static routes for a switch',
      operationId: 'getDeviceSwitchRoutingStaticRoutes',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.array(
                  v.object({
                    staticRouteId: v.pipe(
                      v.string(),
                      v.description('The identifier of a layer 3 static route'),
                    ),
                    name: v.optional(
                      v.pipe(
                        v.string(),
                        v.description('The name or description of the layer 3 static route'),
                      ),
                    ),
                    subnet: v.pipe(
                      v.string(),
                      v.description(
                        'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
                      ),
                    ),
                    nextHopIp: v.pipe(
                      v.string(),
                      v.description(
                        'The IP address of the router to which traffic for this destination network should be sent',
                      ),
                    ),
                    managementNextHop: v.optional(
                      v.pipe(
                        v.nullable(v.string()),
                        v.description(
                          'Optional fallback next-hop IP address for management traffic',
                        ),
                      ),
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
                              v.description(
                                'Whether or not next-hop IP is reachable via default VRF',
                              ),
                            ),
                          }),
                        ),
                        v.description(
                          'VRF settings of the static route. Requires IOS XE 17.18 or higher.',
                        ),
                      ),
                    ),
                    advertiseViaOspfEnabled: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description('Option to advertise static routes via OSPF'),
                      ),
                    ),
                    preferOverOspfRoutesEnabled: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description('Option to prefer static routes over OSPF routes'),
                      ),
                    ),
                  }),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.object({
                  staticRouteId: v.pipe(
                    v.string(),
                    v.description('The identifier of a layer 3 static route'),
                  ),
                  name: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The name or description of the layer 3 static route'),
                    ),
                  ),
                  subnet: v.pipe(
                    v.string(),
                    v.description(
                      'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
                    ),
                  ),
                  nextHopIp: v.pipe(
                    v.string(),
                    v.description(
                      'The IP address of the router to which traffic for this destination network should be sent',
                    ),
                  ),
                  managementNextHop: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description('Optional fallback next-hop IP address for management traffic'),
                    ),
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
                            v.description(
                              'Whether or not next-hop IP is reachable via default VRF',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'VRF settings of the static route. Requires IOS XE 17.18 or higher.',
                      ),
                    ),
                  ),
                  advertiseViaOspfEnabled: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Option to advertise static routes via OSPF'),
                    ),
                  ),
                  preferOverOspfRoutesEnabled: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Option to prefer static routes over OSPF routes'),
                    ),
                  ),
                }),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return a layer 3 static route for a switch',
      operationId: 'getDeviceSwitchRoutingStaticRoute',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  staticRouteId: v.pipe(
                    v.string(),
                    v.description('The identifier of a layer 3 static route'),
                  ),
                  name: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The name or description of the layer 3 static route'),
                    ),
                  ),
                  subnet: v.pipe(
                    v.string(),
                    v.description(
                      'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
                    ),
                  ),
                  nextHopIp: v.pipe(
                    v.string(),
                    v.description(
                      'The IP address of the router to which traffic for this destination network should be sent',
                    ),
                  ),
                  managementNextHop: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description('Optional fallback next-hop IP address for management traffic'),
                    ),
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
                            v.description(
                              'Whether or not next-hop IP is reachable via default VRF',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'VRF settings of the static route. Requires IOS XE 17.18 or higher.',
                      ),
                    ),
                  ),
                  advertiseViaOspfEnabled: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Option to advertise static routes via OSPF'),
                    ),
                  ),
                  preferOverOspfRoutesEnabled: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Option to prefer static routes over OSPF routes'),
                    ),
                  ),
                }),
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
    validator('param', v.object({ serial: v.string(), staticRouteId: v.string() })),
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
                v.object({
                  staticRouteId: v.pipe(
                    v.string(),
                    v.description('The identifier of a layer 3 static route'),
                  ),
                  name: v.optional(
                    v.pipe(
                      v.string(),
                      v.description('The name or description of the layer 3 static route'),
                    ),
                  ),
                  subnet: v.pipe(
                    v.string(),
                    v.description(
                      'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
                    ),
                  ),
                  nextHopIp: v.pipe(
                    v.string(),
                    v.description(
                      'The IP address of the router to which traffic for this destination network should be sent',
                    ),
                  ),
                  managementNextHop: v.optional(
                    v.pipe(
                      v.nullable(v.string()),
                      v.description('Optional fallback next-hop IP address for management traffic'),
                    ),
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
                            v.description(
                              'Whether or not next-hop IP is reachable via default VRF',
                            ),
                          ),
                        }),
                      ),
                      v.description(
                        'VRF settings of the static route. Requires IOS XE 17.18 or higher.',
                      ),
                    ),
                  ),
                  advertiseViaOspfEnabled: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Option to advertise static routes via OSPF'),
                    ),
                  ),
                  preferOverOspfRoutesEnabled: v.optional(
                    v.pipe(
                      v.boolean(),
                      v.description('Option to prefer static routes over OSPF routes'),
                    ),
                  ),
                }),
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
    validator('param', v.object({ serial: v.string(), staticRouteId: v.string() })),
    validator(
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
    describeRoute({
      description: 'Delete a layer 3 static route for a switch',
      operationId: 'deleteDeviceSwitchRoutingStaticRoute',
      responses: { '204': { description: 'Successful operation' } },
      security: [{ oauth2: ['switch:config:write'] }],
      summary: 'Delete a layer 3 static route for a switch',
      tags: ['switch', 'configure', 'routing', 'staticRoutes'],
    }),
    validator('param', v.object({ serial: v.string(), staticRouteId: v.string() })),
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
                v.partial(
                  v.object({
                    enabled: v.pipe(
                      v.boolean(),
                      v.description('Enable or disable warm spare for a switch'),
                    ),
                    primarySerial: v.pipe(
                      v.string(),
                      v.description('Serial number of the primary switch'),
                    ),
                    spareSerial: v.pipe(
                      v.string(),
                      v.description('Serial number of the warm spare switch'),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    enabled: v.pipe(
                      v.boolean(),
                      v.description('Enable or disable warm spare for a switch'),
                    ),
                    primarySerial: v.pipe(
                      v.string(),
                      v.description('Serial number of the primary switch'),
                    ),
                    spareSerial: v.pipe(
                      v.string(),
                      v.description('Serial number of the warm spare switch'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Update alternate management interface IPv6 address',
      operationId: 'updateDeviceWirelessAlternateManagementInterfaceIpv6',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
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
                              v.description(
                                'The type of address assignment. Either static or dynamic.',
                              ),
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
                                'The IPv6 prefix of the interface. Required if IPv6 object is included.',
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return the bluetooth settings for a wireless device',
      operationId: 'getDeviceWirelessBluetoothSettings',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    uuid: v.pipe(
                      v.string(),
                      v.description(
                        "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
                      ),
                    ),
                    major: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
                      ),
                    ),
                    minor: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
                      ),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    uuid: v.pipe(
                      v.string(),
                      v.description(
                        "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
                      ),
                    ),
                    major: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
                      ),
                    ),
                    minor: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description(
                        "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
                      ),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Aggregated connectivity info for a given AP on this network',
      operationId: 'getDeviceWirelessConnectionStats',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    serial: v.pipe(v.string(), v.description('The serial number for the device')),
                    connectionStats: v.pipe(
                      v.partial(
                        v.object({
                          assoc: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of failed association attempts'),
                          ),
                          auth: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of failed authentication attempts'),
                          ),
                          dhcp: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of failed DHCP attempts'),
                          ),
                          dns: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of failed DNS attempts'),
                          ),
                          success: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('The number of successful connection attempts'),
                          ),
                        }),
                      ),
                      v.description('The connection stats of the device'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return the ESL settings of a device',
      operationId: 'getDeviceWirelessElectronicShelfLabel',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    apEslId: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('An identifier for the device used by the ESL system'),
                    ),
                    serial: v.pipe(v.string(), v.description('The serial number of the device')),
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
                    networkId: v.pipe(
                      v.string(),
                      v.description("The identifier for the device's network"),
                    ),
                    hostname: v.pipe(
                      v.string(),
                      v.description('Hostname of the ESL management service'),
                    ),
                    provider: v.pipe(
                      v.string(),
                      v.description('The service providing ESL functionality'),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    apEslId: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('An identifier for the device used by the ESL system'),
                    ),
                    serial: v.pipe(v.string(), v.description('The serial number of the device')),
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
                    networkId: v.pipe(
                      v.string(),
                      v.description("The identifier for the device's network"),
                    ),
                    hostname: v.pipe(
                      v.string(),
                      v.description('Hostname of the ESL management service'),
                    ),
                    provider: v.pipe(
                      v.string(),
                      v.description('The service providing ESL functionality'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Aggregated latency info for a given AP on this network',
      operationId: 'getDeviceWirelessLatencyStats',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    serial: v.pipe(v.string(), v.description('The serial number for the device')),
                    latencyStats: v.pipe(
                      v.partial(
                        v.object({
                          backgroundTraffic: v.pipe(
                            v.partial(
                              v.object({
                                rawDistribution: v.pipe(
                                  v.any(),
                                  v.description(
                                    'Raw distribution of latency buckets in milliseconds to sample counts',
                                  ),
                                ),
                                avg: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                  v.description('Average latency in milliseconds'),
                                ),
                              }),
                            ),
                            v.description('Background traffic latency stats'),
                          ),
                          bestEffortTraffic: v.pipe(
                            v.partial(
                              v.object({
                                rawDistribution: v.pipe(
                                  v.any(),
                                  v.description(
                                    'Raw distribution of latency buckets in milliseconds to sample counts',
                                  ),
                                ),
                                avg: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                  v.description('Average latency in milliseconds'),
                                ),
                              }),
                            ),
                            v.description('Best effort traffic latency stats'),
                          ),
                          videoTraffic: v.pipe(
                            v.partial(
                              v.object({
                                rawDistribution: v.pipe(
                                  v.any(),
                                  v.description(
                                    'Raw distribution of latency buckets in milliseconds to sample counts',
                                  ),
                                ),
                                avg: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                  v.description('Average latency in milliseconds'),
                                ),
                              }),
                            ),
                            v.description('Video traffic latency stats'),
                          ),
                          voiceTraffic: v.pipe(
                            v.partial(
                              v.object({
                                rawDistribution: v.pipe(
                                  v.any(),
                                  v.description(
                                    'Raw distribution of latency buckets in milliseconds to sample counts',
                                  ),
                                ),
                                avg: v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                  v.description('Average latency in milliseconds'),
                                ),
                              }),
                            ),
                            v.description('Voice traffic latency stats'),
                          ),
                        }),
                      ),
                      v.description('Latency stats for the device'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return the radio overrides of a device',
      operationId: 'getDeviceWirelessRadioOverrides',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    serial: v.pipe(v.string(), v.description('The device serial')),
                    network: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(v.string(), v.description('The network identifier')),
                        }),
                      ),
                      v.description("The device's network"),
                    ),
                    rfProfile: v.pipe(
                      v.partial(
                        v.object({ id: v.pipe(v.string(), v.description('RF Profile ID')) }),
                      ),
                      v.description("The device's RF profile"),
                    ),
                    radios: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            enabled: v.pipe(v.boolean(), v.description('Radio enabled')),
                            index: v.pipe(
                              v.string(),
                              v.description('Radio identifier for the device'),
                            ),
                            band: v.pipe(
                              v.picklist(['2.4', '5', '6']),
                              v.description("Radio band: one of '2.4', '5' or '6'"),
                            ),
                            channel: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Radio channel: Valid channels depend on the radio band.',
                              ),
                            ),
                            channelWidth: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Radio channel width: Valid widths depend on the radio band.',
                              ),
                            ),
                            targetPower: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Radio target power: Valid target power depends on the radio band.',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description('Individual radios on the device'),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    serial: v.pipe(v.string(), v.description('The device serial')),
                    network: v.pipe(
                      v.partial(
                        v.object({
                          id: v.pipe(v.string(), v.description('The network identifier')),
                        }),
                      ),
                      v.description("The device's network"),
                    ),
                    rfProfile: v.pipe(
                      v.partial(
                        v.object({ id: v.pipe(v.string(), v.description('RF Profile ID')) }),
                      ),
                      v.description("The device's RF profile"),
                    ),
                    radios: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            enabled: v.pipe(v.boolean(), v.description('Radio enabled')),
                            index: v.pipe(
                              v.string(),
                              v.description('Radio identifier for the device'),
                            ),
                            band: v.pipe(
                              v.picklist(['2.4', '5', '6']),
                              v.description("Radio band: one of '2.4', '5' or '6'"),
                            ),
                            channel: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Radio channel: Valid channels depend on the radio band.',
                              ),
                            ),
                            channelWidth: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Radio channel width: Valid widths depend on the radio band.',
                              ),
                            ),
                            targetPower: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description(
                                'Radio target power: Valid target power depends on the radio band.',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description('Individual radios on the device'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
                v.partial(
                  v.object({
                    serial: v.pipe(v.string(), v.description('The device serial')),
                    rfProfileId: v.pipe(v.string(), v.description('RF Profile ID')),
                    twoFourGhzSettings: v.pipe(
                      v.partial(
                        v.object({
                          channel: v.pipe(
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
                            v.description('Manual channel for 2.4 GHz'),
                          ),
                          targetPower: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Manual target power for 2.4 GHz'),
                          ),
                        }),
                      ),
                      v.description('Manual radio settings for 2.4 GHz'),
                    ),
                    fiveGhzSettings: v.pipe(
                      v.partial(
                        v.object({
                          channel: v.pipe(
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
                            v.description('Manual channel for 5 GHz'),
                          ),
                          channelWidth: v.pipe(
                            v.union([
                              v.literal(0),
                              v.literal(20),
                              v.literal(40),
                              v.literal(80),
                              v.literal(160),
                            ]),
                            v.description('Manual channel width for 5 GHz'),
                          ),
                          targetPower: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Manual target power for 5 GHz'),
                          ),
                        }),
                      ),
                      v.description('Manual radio settings for 5 GHz'),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    serial: v.pipe(v.string(), v.description('The device serial')),
                    rfProfileId: v.pipe(v.string(), v.description('RF Profile ID')),
                    twoFourGhzSettings: v.pipe(
                      v.partial(
                        v.object({
                          channel: v.pipe(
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
                            v.description('Manual channel for 2.4 GHz'),
                          ),
                          targetPower: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Manual target power for 2.4 GHz'),
                          ),
                        }),
                      ),
                      v.description('Manual radio settings for 2.4 GHz'),
                    ),
                    fiveGhzSettings: v.pipe(
                      v.partial(
                        v.object({
                          channel: v.pipe(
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
                            v.description('Manual channel for 5 GHz'),
                          ),
                          channelWidth: v.pipe(
                            v.union([
                              v.literal(0),
                              v.literal(20),
                              v.literal(40),
                              v.literal(80),
                              v.literal(160),
                            ]),
                            v.description('Manual channel width for 5 GHz'),
                          ),
                          targetPower: v.pipe(
                            v.pipe(v.number(), v.integer()),
                            v.description('Manual target power for 5 GHz'),
                          ),
                        }),
                      ),
                      v.description('Manual radio settings for 5 GHz'),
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
    validator('param', v.object({ serial: v.string() })),
    validator(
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
    describeRoute({
      description: 'Return the SSID statuses of an access point',
      operationId: 'getDeviceWirelessStatus',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    basicServiceSets: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            ssidName: v.pipe(v.string(), v.description('Name of wireless network')),
                            ssidNumber: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Unique identifier of wireless network'),
                            ),
                            enabled: v.pipe(
                              v.boolean(),
                              v.description('Status of wireless network'),
                            ),
                            band: v.pipe(
                              v.string(),
                              v.description('Frequency range used by wireless network'),
                            ),
                            bssid: v.pipe(
                              v.string(),
                              v.description('Unique identifier of wireless access point'),
                            ),
                            channel: v.pipe(
                              v.pipe(v.number(), v.integer()),
                              v.description('Frequency channel used by wireless network'),
                            ),
                            channelWidth: v.pipe(
                              v.string(),
                              v.description('Width of frequency channel used by wireless network'),
                            ),
                            power: v.pipe(v.string(), v.description('Strength of wireless signal')),
                            visible: v.pipe(
                              v.boolean(),
                              v.description('Whether the SSID is advertised or hidden'),
                            ),
                            broadcasting: v.pipe(
                              v.boolean(),
                              v.description(
                                'Whether the SSID is broadcasting based on an availability schedule',
                              ),
                            ),
                          }),
                        ),
                      ),
                      v.description('SSID status list'),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    enrollmentId: v.pipe(
                      v.string(),
                      v.description('Id to check the status of your enrollment'),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description('Url to check the status of your enrollment'),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                        }),
                      ),
                      v.description('Enrollment parameters'),
                    ),
                    status: v.pipe(v.string(), v.description('Status of the enrollment')),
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
    validator('param', v.object({ serial: v.string() })),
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
                v.partial(
                  v.object({
                    enrollmentId: v.pipe(
                      v.string(),
                      v.description('Id to check the status of your enrollment'),
                    ),
                    url: v.pipe(
                      v.string(),
                      v.description('Url to check the status of your enrollment'),
                    ),
                    request: v.pipe(
                      v.partial(
                        v.object({
                          serial: v.pipe(v.string(), v.description('Device serial number')),
                        }),
                      ),
                      v.description('Enrollment parameters'),
                    ),
                    status: v.pipe(v.string(), v.description('Status of the enrollment')),
                    enrollmentStartedAt: v.pipe(v.string(), v.description('Enrollment started at')),
                    doorLocks: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            doorLockId: v.pipe(v.string(), v.description('The Door Lock ID')),
                            name: v.pipe(v.string(), v.description('The Door lock name')),
                            shortId: v.pipe(v.string(), v.description('The Door lock short ID')),
                            lqi: v.pipe(v.string(), v.description('The Door lock L quality index')),
                            rssi: v.pipe(
                              v.string(),
                              v.description('The Door lock received signal strength indicator'),
                            ),
                            status: v.pipe(
                              v.picklist(['offline', 'online']),
                              v.description('The Door lock status, either online or offline.'),
                            ),
                            eui64: v.pipe(
                              v.string(),
                              v.description('The Door lock unique identifier per network'),
                            ),
                            enrolledAt: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description('Date time the door lock was enrolled'),
                            ),
                            lastSeenAt: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description('Date time the door lock last send any messages'),
                            ),
                            network: v.pipe(
                              v.partial(
                                v.object({
                                  id: v.pipe(v.string(), v.description('Network ID')),
                                  name: v.pipe(v.string(), v.description('Network name')),
                                }),
                              ),
                              v.description('Network this door lock is connected to'),
                            ),
                            gateway: v.pipe(
                              v.partial(
                                v.object({
                                  name: v.pipe(v.string(), v.description('MR Device Name')),
                                  serial: v.pipe(v.string(), v.description('Gateway serial')),
                                }),
                              ),
                              v.description('Gateway this door lock is connected to'),
                            ),
                          }),
                        ),
                      ),
                      v.description('Door locks'),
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
    validator('param', v.object({ serial: v.string(), enrollmentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
