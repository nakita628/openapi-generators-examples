import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  name: z.string().meta({ description: 'Name of the device' }).exactOptional(),
                  lat: z.float32().meta({ description: 'Latitude of the device' }).exactOptional(),
                  lng: z.float32().meta({ description: 'Longitude of the device' }).exactOptional(),
                  address: z
                    .string()
                    .meta({ description: 'Physical address of the device' })
                    .exactOptional(),
                  notes: z
                    .string()
                    .meta({ description: 'Notes for the device, limited to 255 characters' })
                    .exactOptional(),
                  tags: z
                    .array(z.string())
                    .meta({ description: 'List of tags assigned to the device' })
                    .exactOptional(),
                  networkId: z
                    .string()
                    .meta({ description: 'ID of the network the device belongs to' })
                    .exactOptional(),
                  serial: z
                    .string()
                    .meta({ description: 'Serial number of the device' })
                    .exactOptional(),
                  model: z.string().meta({ description: 'Model of the device' }).exactOptional(),
                  mac: z
                    .string()
                    .meta({ description: 'MAC address of the device' })
                    .exactOptional(),
                  lanIp: z
                    .string()
                    .meta({ description: 'LAN IP address of the device' })
                    .exactOptional(),
                  firmware: z
                    .string()
                    .meta({ description: 'Firmware version of the device' })
                    .exactOptional(),
                  floorPlanId: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'The floor plan to associate to this device. null disassociates the device from the floorplan.',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({ description: 'URL link to the device in the Meraki Dashboard' })
                    .exactOptional(),
                  details: z
                    .array(
                      z.object({
                        name: z
                          .string()
                          .meta({ description: 'Additional property name' })
                          .exactOptional(),
                        value: z
                          .string()
                          .meta({ description: 'Additional property value' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Additional device information' })
                    .exactOptional(),
                  beaconIdParams: z
                    .object({
                      uuid: z
                        .string()
                        .meta({ description: 'The UUID to be used in the beacon identifier' })
                        .exactOptional(),
                      major: z
                        .int()
                        .meta({
                          description: 'The major number to be used in the beacon identifier',
                        })
                        .exactOptional(),
                      minor: z
                        .int()
                        .meta({
                          description: 'The minor number to be used in the beacon identifier',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Beacon Id parameters with an identifier and major and minor versions',
                    })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  name: z.string().meta({ description: 'Name of the device' }).exactOptional(),
                  lat: z.float32().meta({ description: 'Latitude of the device' }).exactOptional(),
                  lng: z.float32().meta({ description: 'Longitude of the device' }).exactOptional(),
                  address: z
                    .string()
                    .meta({ description: 'Physical address of the device' })
                    .exactOptional(),
                  notes: z
                    .string()
                    .meta({ description: 'Notes for the device, limited to 255 characters' })
                    .exactOptional(),
                  tags: z
                    .array(z.string())
                    .meta({ description: 'List of tags assigned to the device' })
                    .exactOptional(),
                  networkId: z
                    .string()
                    .meta({ description: 'ID of the network the device belongs to' })
                    .exactOptional(),
                  serial: z
                    .string()
                    .meta({ description: 'Serial number of the device' })
                    .exactOptional(),
                  model: z.string().meta({ description: 'Model of the device' }).exactOptional(),
                  mac: z
                    .string()
                    .meta({ description: 'MAC address of the device' })
                    .exactOptional(),
                  lanIp: z
                    .string()
                    .meta({ description: 'LAN IP address of the device' })
                    .exactOptional(),
                  firmware: z
                    .string()
                    .meta({ description: 'Firmware version of the device' })
                    .exactOptional(),
                  floorPlanId: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'The floor plan to associate to this device. null disassociates the device from the floorplan.',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({ description: 'URL link to the device in the Meraki Dashboard' })
                    .exactOptional(),
                  details: z
                    .array(
                      z.object({
                        name: z
                          .string()
                          .meta({ description: 'Additional property name' })
                          .exactOptional(),
                        value: z
                          .string()
                          .meta({ description: 'Additional property value' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Additional device information' })
                    .exactOptional(),
                  beaconIdParams: z
                    .object({
                      uuid: z
                        .string()
                        .meta({ description: 'The UUID to be used in the beacon identifier' })
                        .exactOptional(),
                      major: z
                        .int()
                        .meta({
                          description: 'The major number to be used in the beacon identifier',
                        })
                        .exactOptional(),
                      minor: z
                        .int()
                        .meta({
                          description: 'The minor number to be used in the beacon identifier',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Beacon Id parameters with an identifier and major and minor versions',
                    })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return the DHCP subnet information for an appliance',
      operationId: 'getDeviceApplianceDhcpSubnets',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    subnet: z.string().meta({ description: 'Subnet' }).exactOptional(),
                    vlanId: z.int().meta({ description: 'VLAN ID' }).exactOptional(),
                    usedCount: z
                      .int()
                      .meta({ description: 'Count of used IP addresses in subnet' })
                      .exactOptional(),
                    freeCount: z
                      .int()
                      .meta({ description: 'Count of free IP addresses in subnet' })
                      .exactOptional(),
                  }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  number: z
                    .string()
                    .meta({ description: "A port's identifier as labeled on the device" })
                    .exactOptional(),
                  interface: z
                    .object({
                      name: z
                        .string()
                        .meta({ description: 'The full interface identifier for this port' })
                        .exactOptional(),
                      slot: z
                        .int()
                        .nullable()
                        .meta({ description: 'The slot for this port' })
                        .exactOptional(),
                      subslot: z
                        .int()
                        .nullable()
                        .meta({ description: 'The subslot for this port' })
                        .exactOptional(),
                      number: z
                        .int()
                        .meta({ description: 'The leaf interface number for this port' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The structured interface identifier for this port' })
                    .exactOptional(),
                  enabled: z
                    .boolean()
                    .meta({ description: 'Indicates whether the port is enabled' })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'The name of the interface the port is mapped to' })
                    .exactOptional(),
                  personality: z
                    .object({
                      mode: z
                        .enum(['lan', 'wan'])
                        .meta({
                          description:
                            "The type of interface, 'wan' or 'lan', the port is configured as",
                        })
                        .exactOptional(),
                      isFlexible: z
                        .boolean()
                        .meta({
                          description:
                            'Indicates whether the port interface type can convert between WAN and LAN',
                        })
                        .exactOptional(),
                      layer: z
                        .object({
                          mode: z
                            .union([z.literal(2), z.literal(3)])
                            .meta({ description: 'The layer at which the port operates' })
                            .exactOptional(),
                          isFlexible: z
                            .boolean()
                            .meta({ description: 'Whether the layer mode is mutable' })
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
                        .meta({ description: 'Describes the uplink device' })
                        .exactOptional(),
                      primary: z
                        .boolean()
                        .meta({
                          description:
                            "Indicates whether the uplink has the highest priority among the device's WAN ports",
                        })
                        .exactOptional(),
                    })
                    .meta({ description: "The port's settings when in WAN mode" })
                    .exactOptional(),
                  downlink: z
                    .object({
                      mode: z
                        .string()
                        .meta({
                          description: "Indicates whether the port is in 'trunk' or 'access' mode",
                        })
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
                                  description:
                                    'Indicates whether the trunk port is Peer SGT capable',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description: 'Security Group Tag settings for this trunk port',
                            })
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
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: "Update configurations for an appliance's specified port",
      operationId: 'updateDeviceApplianceInterfacesPort',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  number: z
                    .string()
                    .meta({ description: "A port's identifier as labeled on the device" })
                    .exactOptional(),
                  interface: z
                    .object({
                      name: z
                        .string()
                        .meta({ description: 'The full interface identifier for this port' })
                        .exactOptional(),
                      slot: z
                        .int()
                        .nullable()
                        .meta({ description: 'The slot for this port' })
                        .exactOptional(),
                      subslot: z
                        .int()
                        .nullable()
                        .meta({ description: 'The subslot for this port' })
                        .exactOptional(),
                      number: z
                        .int()
                        .meta({ description: 'The leaf interface number for this port' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The structured interface identifier for this port' })
                    .exactOptional(),
                  enabled: z
                    .boolean()
                    .meta({ description: 'Indicates whether the port is enabled' })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ description: 'The name of the interface the port is mapped to' })
                    .exactOptional(),
                  personality: z
                    .object({
                      mode: z
                        .enum(['lan', 'wan'])
                        .meta({
                          description:
                            "The type of interface, 'wan' or 'lan', the port is configured as",
                        })
                        .exactOptional(),
                      isFlexible: z
                        .boolean()
                        .meta({
                          description:
                            'Indicates whether the port interface type can convert between WAN and LAN',
                        })
                        .exactOptional(),
                      layer: z
                        .object({
                          mode: z
                            .union([z.literal(2), z.literal(3)])
                            .meta({ description: 'The layer at which the port operates' })
                            .exactOptional(),
                          isFlexible: z
                            .boolean()
                            .meta({ description: 'Whether the layer mode is mutable' })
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
                        .meta({ description: 'Describes the uplink device' })
                        .exactOptional(),
                      primary: z
                        .boolean()
                        .meta({
                          description:
                            "Indicates whether the uplink has the highest priority among the device's WAN ports",
                        })
                        .exactOptional(),
                    })
                    .meta({ description: "The port's settings when in WAN mode" })
                    .exactOptional(),
                  downlink: z
                    .object({
                      mode: z
                        .string()
                        .meta({
                          description: "Indicates whether the port is in 'trunk' or 'access' mode",
                        })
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
                                  description:
                                    'Indicates whether the trunk port is Peer SGT capable',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description: 'Security Group Tag settings for this trunk port',
                            })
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
                }),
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
    validator('param', z.object({ serial: z.string(), number: z.string() })),
    validator(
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
                z.object({
                  perfScore: z
                    .float32()
                    .meta({ description: 'Utilization for the device' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return current delegated IPv6 prefixes on an appliance.',
      operationId: 'getDeviceAppliancePrefixesDelegated',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    origin: z
                      .object({
                        interface: z
                          .string()
                          .meta({ description: 'Uplink interface for this delegated prefix.' }),
                      })
                      .meta({ description: 'Origin details for the delegated prefix.' })
                      .exactOptional(),
                    prefix: z
                      .string()
                      .meta({ description: 'Delegated IPv6 prefix in CIDR notation.' }),
                    counts: z
                      .object({
                        assigned: z
                          .int()
                          .meta({ description: 'Number of assigned VLAN prefixes.' }),
                        available: z
                          .int()
                          .meta({ description: 'Number of available VLAN prefixes.' }),
                      })
                      .meta({ description: 'Usage counters for the delegated prefix.' })
                      .exactOptional(),
                    method: z.enum(['auto', 'manual']).meta({ description: 'Delegation method.' }),
                    staticDelegatedPrefixId: z
                      .string()
                      .meta({
                        description: 'Static delegated prefix id. Present when method is manual.',
                      })
                      .exactOptional(),
                    description: z
                      .string()
                      .meta({ description: 'Description for a manual delegated prefix.' })
                      .exactOptional(),
                    isPreferred: z
                      .boolean()
                      .meta({ description: 'Whether this delegated prefix is preferred.' }),
                    expiresAt: z.iso
                      .datetime({ offset: true })
                      .nullable()
                      .meta({ description: 'Expiration time of the delegated prefix.' })
                      .exactOptional(),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.array(
                  z.object({
                    vlan: z
                      .object({
                        id: z.int().meta({ description: 'VLAN id.' }),
                        name: z.string().meta({ description: 'VLAN name.' }),
                      })
                      .meta({ description: 'VLAN details for the prefix assignment.' })
                      .exactOptional(),
                    origin: z
                      .object({
                        interface: z.string().meta({ description: 'Uplink interface origin.' }),
                        prefix: z
                          .string()
                          .nullable()
                          .meta({ description: 'Delegated origin prefix.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Delegated prefix origin for this VLAN assignment.' })
                      .exactOptional(),
                    status: z
                      .enum(['Active', 'Expiring soon', 'Not assigned'])
                      .meta({ description: 'Current assignment status.' }),
                    ipv6: z
                      .object({
                        prefix: z
                          .string()
                          .nullable()
                          .meta({ description: 'Assigned IPv6 subnet prefix.' })
                          .exactOptional(),
                        address: z
                          .string()
                          .meta({ description: 'IPv6 address assigned to the MX on the VLAN.' }),
                        linkLocal: z
                          .object({
                            address: z
                              .string()
                              .nullable()
                              .meta({ description: 'Link-local address.' })
                              .exactOptional(),
                          })
                          .meta({ description: 'IPv6 link-local address.' })
                          .exactOptional(),
                        solicitedNodeMulticast: z
                          .object({
                            address: z
                              .string()
                              .nullable()
                              .meta({ description: 'Solicited-node multicast address.' })
                              .exactOptional(),
                          })
                          .meta({ description: 'IPv6 solicited-node multicast address.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'IPv6 assignment details for the VLAN.' })
                      .exactOptional(),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  serial: z.string().meta({ description: 'The device serial' }).exactOptional(),
                  rfProfileId: z.string().meta({ description: 'RF Profile ID' }).exactOptional(),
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
                        .meta({ description: 'Manual channel for 2.4 GHz' })
                        .exactOptional(),
                      targetPower: z
                        .int()
                        .meta({ description: 'Manual target power for 2.4 GHz' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Manual radio settings for 2.4 GHz' })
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
                        .meta({ description: 'Manual channel for 5 GHz' })
                        .exactOptional(),
                      channelWidth: z
                        .union([
                          z.literal(0),
                          z.literal(20),
                          z.literal(40),
                          z.literal(80),
                          z.literal(160),
                        ])
                        .meta({ description: 'Manual channel width for 5 GHz' })
                        .exactOptional(),
                      targetPower: z
                        .int()
                        .meta({ description: 'Manual target power for 5 GHz' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Manual radio settings for 5 GHz' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  serial: z.string().meta({ description: 'The device serial' }).exactOptional(),
                  rfProfileId: z.string().meta({ description: 'RF Profile ID' }).exactOptional(),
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
                        .meta({ description: 'Manual channel for 2.4 GHz' })
                        .exactOptional(),
                      targetPower: z
                        .int()
                        .meta({ description: 'Manual target power for 2.4 GHz' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Manual radio settings for 2.4 GHz' })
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
                        .meta({ description: 'Manual channel for 5 GHz' })
                        .exactOptional(),
                      channelWidth: z
                        .union([
                          z.literal(0),
                          z.literal(20),
                          z.literal(40),
                          z.literal(80),
                          z.literal(160),
                        ])
                        .meta({ description: 'Manual channel width for 5 GHz' })
                        .exactOptional(),
                      targetPower: z
                        .int()
                        .meta({ description: 'Manual target power for 5 GHz' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Manual radio settings for 5 GHz' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return the uplink settings for a secure router or security appliance',
      operationId: 'getDeviceApplianceUplinksSettings',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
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
                                .meta({
                                  description: 'The ID of the VLAN to use for VLAN tagging.',
                                })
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
                                      description:
                                        'IP address and subnet mask when in static mode.',
                                    })
                                    .exactOptional(),
                                  gateway: z
                                    .string()
                                    .meta({
                                      description: 'Gateway IP address when in static mode.',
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
                                    .meta({
                                      description: 'Whether PPPoE authentication is enabled.',
                                    })
                                    .exactOptional(),
                                  username: z
                                    .string()
                                    .meta({ description: 'Username for PPPoE authentication.' })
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
                                  description:
                                    'Whether the IPoE transition IPv4 to IPv6 is enabled.',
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
                                      description:
                                        'Whether IPoE transition  authentication is enabled.',
                                    })
                                    .exactOptional(),
                                  username: z
                                    .string()
                                    .meta({
                                      description: 'Username for IPoE transition authentication.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'Settings for IPoE transition Authentication.',
                                })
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
                                    .meta({
                                      description: 'Static IPv4 settings for the IPoE transition.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'IPv4 specific settings for the IPoE transition.',
                                })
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
                                .meta({
                                  description: 'IPv6 specific settings for the IPoE transition.',
                                })
                                .exactOptional(),
                              isp: z
                                .object({
                                  name: z
                                    .string()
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
                                        .meta({ description: 'How MAP rules are obtained.' })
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
                                                      })
                                                      .exactOptional(),
                                                    length: z
                                                      .int()
                                                      .min(0)
                                                      .max(128)
                                                      .meta({
                                                        description: 'IPv6 prefix length (0-128).',
                                                      })
                                                      .exactOptional(),
                                                  })
                                                  .meta({
                                                    description:
                                                      'IPv6 prefix used by the MAP rule.',
                                                  })
                                                  .exactOptional(),
                                              })
                                              .meta({
                                                description: 'IPv6 settings used by the MAP rule.',
                                              })
                                              .exactOptional(),
                                            ipv4: z
                                              .object({
                                                prefix: z
                                                  .object({
                                                    address: z
                                                      .string()
                                                      .meta({
                                                        description:
                                                          'IPv4 network address used by the MAP rule, without the prefix length.',
                                                      })
                                                      .exactOptional(),
                                                    length: z
                                                      .int()
                                                      .min(0)
                                                      .max(32)
                                                      .meta({
                                                        description: 'IPv4 prefix length (0-32).',
                                                      })
                                                      .exactOptional(),
                                                  })
                                                  .meta({
                                                    description:
                                                      'IPv4 prefix used by the MAP rule.',
                                                  })
                                                  .exactOptional(),
                                              })
                                              .meta({
                                                description: 'IPv4 settings used by the MAP rule.',
                                              })
                                              .exactOptional(),
                                            borderRelay: z
                                              .object({
                                                address: z
                                                  .string()
                                                  .nullable()
                                                  .meta({
                                                    description:
                                                      'IPv6 border relay address for MAP-E.',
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
                                              .meta({
                                                description: 'MAP border relay address or prefix.',
                                              })
                                              .exactOptional(),
                                            eaBitLength: z
                                              .int()
                                              .min(0)
                                              .max(48)
                                              .meta({
                                                description: 'Embedded address bit length (0-48).',
                                              })
                                              .exactOptional(),
                                            psIdOffset: z
                                              .int()
                                              .min(0)
                                              .max(15)
                                              .meta({ description: 'PSID offset (0-15).' })
                                              .exactOptional(),
                                          }),
                                        )
                                        .max(1)
                                        .meta({ description: 'Manual MAP rules.' })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description: 'MAP rule source and manual rule entries.',
                                    })
                                    .exactOptional(),
                                  draft: z
                                    .object({
                                      enabled: z
                                        .boolean()
                                        .nullable()
                                        .meta({
                                          description: 'Whether MAP-E draft mode is enabled.',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({ description: 'MAP-E draft mode.' })
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'MAP-E/MAP-T settings for the IPoE transition.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Configuration options for IPoE transition IPv4 to IPv6.',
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
                                .meta({
                                  description: 'The ID of the VLAN to use for VLAN tagging.',
                                })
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
                                      description:
                                        'IP address and subnet mask when in static mode.',
                                    })
                                    .exactOptional(),
                                  gateway: z
                                    .string()
                                    .meta({
                                      description: 'Gateway IP address when in static mode.',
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
                                    .meta({
                                      description: 'Whether PPPoE authentication is enabled.',
                                    })
                                    .exactOptional(),
                                  username: z
                                    .string()
                                    .meta({ description: 'Username for PPPoE authentication.' })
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
                                  description:
                                    'Whether the IPoE transition IPv4 to IPv6 is enabled.',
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
                                      description:
                                        'Whether IPoE transition  authentication is enabled.',
                                    })
                                    .exactOptional(),
                                  username: z
                                    .string()
                                    .meta({
                                      description: 'Username for IPoE transition authentication.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'Settings for IPoE transition Authentication.',
                                })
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
                                    .meta({
                                      description: 'Static IPv4 settings for the IPoE transition.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'IPv4 specific settings for the IPoE transition.',
                                })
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
                                .meta({
                                  description: 'IPv6 specific settings for the IPoE transition.',
                                })
                                .exactOptional(),
                              isp: z
                                .object({
                                  name: z
                                    .string()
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
                                        .meta({ description: 'How MAP rules are obtained.' })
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
                                                      })
                                                      .exactOptional(),
                                                    length: z
                                                      .int()
                                                      .min(0)
                                                      .max(128)
                                                      .meta({
                                                        description: 'IPv6 prefix length (0-128).',
                                                      })
                                                      .exactOptional(),
                                                  })
                                                  .meta({
                                                    description:
                                                      'IPv6 prefix used by the MAP rule.',
                                                  })
                                                  .exactOptional(),
                                              })
                                              .meta({
                                                description: 'IPv6 settings used by the MAP rule.',
                                              })
                                              .exactOptional(),
                                            ipv4: z
                                              .object({
                                                prefix: z
                                                  .object({
                                                    address: z
                                                      .string()
                                                      .meta({
                                                        description:
                                                          'IPv4 network address used by the MAP rule, without the prefix length.',
                                                      })
                                                      .exactOptional(),
                                                    length: z
                                                      .int()
                                                      .min(0)
                                                      .max(32)
                                                      .meta({
                                                        description: 'IPv4 prefix length (0-32).',
                                                      })
                                                      .exactOptional(),
                                                  })
                                                  .meta({
                                                    description:
                                                      'IPv4 prefix used by the MAP rule.',
                                                  })
                                                  .exactOptional(),
                                              })
                                              .meta({
                                                description: 'IPv4 settings used by the MAP rule.',
                                              })
                                              .exactOptional(),
                                            borderRelay: z
                                              .object({
                                                address: z
                                                  .string()
                                                  .nullable()
                                                  .meta({
                                                    description:
                                                      'IPv6 border relay address for MAP-E.',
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
                                              .meta({
                                                description: 'MAP border relay address or prefix.',
                                              })
                                              .exactOptional(),
                                            eaBitLength: z
                                              .int()
                                              .min(0)
                                              .max(48)
                                              .meta({
                                                description: 'Embedded address bit length (0-48).',
                                              })
                                              .exactOptional(),
                                            psIdOffset: z
                                              .int()
                                              .min(0)
                                              .max(15)
                                              .meta({ description: 'PSID offset (0-15).' })
                                              .exactOptional(),
                                          }),
                                        )
                                        .max(1)
                                        .meta({ description: 'Manual MAP rules.' })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description: 'MAP rule source and manual rule entries.',
                                    })
                                    .exactOptional(),
                                  draft: z
                                    .object({
                                      enabled: z
                                        .boolean()
                                        .nullable()
                                        .meta({
                                          description: 'Whether MAP-E draft mode is enabled.',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({ description: 'MAP-E draft mode.' })
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'MAP-E/MAP-T settings for the IPoE transition.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Configuration options for IPoE transition IPv4 to IPv6.',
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
                            .meta({
                              description: 'Settings for an additional wired WAN interface.',
                            })
                            .safeParse(value).success,
                      ),
                    )
                    .meta({ description: 'Interface settings.' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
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
                                .meta({
                                  description: 'The ID of the VLAN to use for VLAN tagging.',
                                })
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
                                      description:
                                        'IP address and subnet mask when in static mode.',
                                    })
                                    .exactOptional(),
                                  gateway: z
                                    .string()
                                    .meta({
                                      description: 'Gateway IP address when in static mode.',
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
                                    .meta({
                                      description: 'Whether PPPoE authentication is enabled.',
                                    })
                                    .exactOptional(),
                                  username: z
                                    .string()
                                    .meta({ description: 'Username for PPPoE authentication.' })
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
                                  description:
                                    'Whether the IPoE transition IPv4 to IPv6 is enabled.',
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
                                      description:
                                        'Whether IPoE transition  authentication is enabled.',
                                    })
                                    .exactOptional(),
                                  username: z
                                    .string()
                                    .meta({
                                      description: 'Username for IPoE transition authentication.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'Settings for IPoE transition Authentication.',
                                })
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
                                    .meta({
                                      description: 'Static IPv4 settings for the IPoE transition.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'IPv4 specific settings for the IPoE transition.',
                                })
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
                                .meta({
                                  description: 'IPv6 specific settings for the IPoE transition.',
                                })
                                .exactOptional(),
                              isp: z
                                .object({
                                  name: z
                                    .string()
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
                                        .meta({ description: 'How MAP rules are obtained.' })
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
                                                      })
                                                      .exactOptional(),
                                                    length: z
                                                      .int()
                                                      .min(0)
                                                      .max(128)
                                                      .meta({
                                                        description: 'IPv6 prefix length (0-128).',
                                                      })
                                                      .exactOptional(),
                                                  })
                                                  .meta({
                                                    description:
                                                      'IPv6 prefix used by the MAP rule.',
                                                  })
                                                  .exactOptional(),
                                              })
                                              .meta({
                                                description: 'IPv6 settings used by the MAP rule.',
                                              })
                                              .exactOptional(),
                                            ipv4: z
                                              .object({
                                                prefix: z
                                                  .object({
                                                    address: z
                                                      .string()
                                                      .meta({
                                                        description:
                                                          'IPv4 network address used by the MAP rule, without the prefix length.',
                                                      })
                                                      .exactOptional(),
                                                    length: z
                                                      .int()
                                                      .min(0)
                                                      .max(32)
                                                      .meta({
                                                        description: 'IPv4 prefix length (0-32).',
                                                      })
                                                      .exactOptional(),
                                                  })
                                                  .meta({
                                                    description:
                                                      'IPv4 prefix used by the MAP rule.',
                                                  })
                                                  .exactOptional(),
                                              })
                                              .meta({
                                                description: 'IPv4 settings used by the MAP rule.',
                                              })
                                              .exactOptional(),
                                            borderRelay: z
                                              .object({
                                                address: z
                                                  .string()
                                                  .nullable()
                                                  .meta({
                                                    description:
                                                      'IPv6 border relay address for MAP-E.',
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
                                              .meta({
                                                description: 'MAP border relay address or prefix.',
                                              })
                                              .exactOptional(),
                                            eaBitLength: z
                                              .int()
                                              .min(0)
                                              .max(48)
                                              .meta({
                                                description: 'Embedded address bit length (0-48).',
                                              })
                                              .exactOptional(),
                                            psIdOffset: z
                                              .int()
                                              .min(0)
                                              .max(15)
                                              .meta({ description: 'PSID offset (0-15).' })
                                              .exactOptional(),
                                          }),
                                        )
                                        .max(1)
                                        .meta({ description: 'Manual MAP rules.' })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description: 'MAP rule source and manual rule entries.',
                                    })
                                    .exactOptional(),
                                  draft: z
                                    .object({
                                      enabled: z
                                        .boolean()
                                        .nullable()
                                        .meta({
                                          description: 'Whether MAP-E draft mode is enabled.',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({ description: 'MAP-E draft mode.' })
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'MAP-E/MAP-T settings for the IPoE transition.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Configuration options for IPoE transition IPv4 to IPv6.',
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
                                .meta({
                                  description: 'The ID of the VLAN to use for VLAN tagging.',
                                })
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
                                      description:
                                        'IP address and subnet mask when in static mode.',
                                    })
                                    .exactOptional(),
                                  gateway: z
                                    .string()
                                    .meta({
                                      description: 'Gateway IP address when in static mode.',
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
                                    .meta({
                                      description: 'Whether PPPoE authentication is enabled.',
                                    })
                                    .exactOptional(),
                                  username: z
                                    .string()
                                    .meta({ description: 'Username for PPPoE authentication.' })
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
                                  description:
                                    'Whether the IPoE transition IPv4 to IPv6 is enabled.',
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
                                      description:
                                        'Whether IPoE transition  authentication is enabled.',
                                    })
                                    .exactOptional(),
                                  username: z
                                    .string()
                                    .meta({
                                      description: 'Username for IPoE transition authentication.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'Settings for IPoE transition Authentication.',
                                })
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
                                    .meta({
                                      description: 'Static IPv4 settings for the IPoE transition.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'IPv4 specific settings for the IPoE transition.',
                                })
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
                                .meta({
                                  description: 'IPv6 specific settings for the IPoE transition.',
                                })
                                .exactOptional(),
                              isp: z
                                .object({
                                  name: z
                                    .string()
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
                                        .meta({ description: 'How MAP rules are obtained.' })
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
                                                      })
                                                      .exactOptional(),
                                                    length: z
                                                      .int()
                                                      .min(0)
                                                      .max(128)
                                                      .meta({
                                                        description: 'IPv6 prefix length (0-128).',
                                                      })
                                                      .exactOptional(),
                                                  })
                                                  .meta({
                                                    description:
                                                      'IPv6 prefix used by the MAP rule.',
                                                  })
                                                  .exactOptional(),
                                              })
                                              .meta({
                                                description: 'IPv6 settings used by the MAP rule.',
                                              })
                                              .exactOptional(),
                                            ipv4: z
                                              .object({
                                                prefix: z
                                                  .object({
                                                    address: z
                                                      .string()
                                                      .meta({
                                                        description:
                                                          'IPv4 network address used by the MAP rule, without the prefix length.',
                                                      })
                                                      .exactOptional(),
                                                    length: z
                                                      .int()
                                                      .min(0)
                                                      .max(32)
                                                      .meta({
                                                        description: 'IPv4 prefix length (0-32).',
                                                      })
                                                      .exactOptional(),
                                                  })
                                                  .meta({
                                                    description:
                                                      'IPv4 prefix used by the MAP rule.',
                                                  })
                                                  .exactOptional(),
                                              })
                                              .meta({
                                                description: 'IPv4 settings used by the MAP rule.',
                                              })
                                              .exactOptional(),
                                            borderRelay: z
                                              .object({
                                                address: z
                                                  .string()
                                                  .nullable()
                                                  .meta({
                                                    description:
                                                      'IPv6 border relay address for MAP-E.',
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
                                              .meta({
                                                description: 'MAP border relay address or prefix.',
                                              })
                                              .exactOptional(),
                                            eaBitLength: z
                                              .int()
                                              .min(0)
                                              .max(48)
                                              .meta({
                                                description: 'Embedded address bit length (0-48).',
                                              })
                                              .exactOptional(),
                                            psIdOffset: z
                                              .int()
                                              .min(0)
                                              .max(15)
                                              .meta({ description: 'PSID offset (0-15).' })
                                              .exactOptional(),
                                          }),
                                        )
                                        .max(1)
                                        .meta({ description: 'Manual MAP rules.' })
                                        .exactOptional(),
                                    })
                                    .meta({
                                      description: 'MAP rule source and manual rule entries.',
                                    })
                                    .exactOptional(),
                                  draft: z
                                    .object({
                                      enabled: z
                                        .boolean()
                                        .nullable()
                                        .meta({
                                          description: 'Whether MAP-E draft mode is enabled.',
                                        })
                                        .exactOptional(),
                                    })
                                    .meta({ description: 'MAP-E draft mode.' })
                                    .exactOptional(),
                                })
                                .meta({
                                  description: 'MAP-E/MAP-T settings for the IPoE transition.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description:
                                'Configuration options for IPoE transition IPv4 to IPv6.',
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
                            .meta({
                              description: 'Settings for an additional wired WAN interface.',
                            })
                            .safeParse(value).success,
                      ),
                    )
                    .meta({ description: 'Interface settings.' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Generate a new vMX authentication token',
      operationId: 'createDeviceApplianceVmxAuthenticationToken',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  token: z
                    .string()
                    .meta({
                      description: 'The newly generated authentication token for the vMX instance',
                    })
                    .exactOptional(),
                  expiresAt: z
                    .string()
                    .meta({ description: 'The expiration time for the token, in ISO 8601 format' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  duration: z
                    .int()
                    .meta({
                      description:
                        'The duration in seconds. Will be between 5 and 120. Default is 20 seconds',
                    })
                    .exactOptional(),
                  period: z
                    .int()
                    .meta({
                      description:
                        'The period in milliseconds. Will be between 100 and 1000. Default is 160 milliseconds',
                    })
                    .exactOptional(),
                  duty: z
                    .int()
                    .meta({
                      description:
                        'The duty cycle as the percent active. Will be between 10 and 90. Default is 50',
                    })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
                z.object({
                  ts: z.string().meta({ description: 'The current time' }).exactOptional(),
                  zones: z
                    .object({
                      zoneId: z
                        .object({
                          person: z
                            .int()
                            .meta({ description: 'The count per type, dynamic' })
                            .exactOptional(),
                        })
                        .meta({ description: 'The zone state, dynamic' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The zones state' })
                    .exactOptional(),
                }),
              ),
              example: { ts: '2018-08-15T18:32:38.123Z', zones: { zoneId: { person: 0 } } },
            },
          },
        },
      },
      summary: 'Returns live state from camera analytics zones',
      tags: ['camera', 'monitor', 'analytics', 'live'],
    }),
    validator('param', z.object({ serial: z.string() })),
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
                z.array(
                  z.object({
                    startTs: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The start time' })
                      .exactOptional(),
                    endTs: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The end time' })
                      .exactOptional(),
                    zoneId: z.int().meta({ description: 'The zone id' }).exactOptional(),
                    entrances: z
                      .int()
                      .meta({ description: 'The number of sentrances' })
                      .exactOptional(),
                    averageCount: z
                      .float32()
                      .meta({ description: 'The average count' })
                      .exactOptional(),
                  }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
                z.array(
                  z.object({
                    startTs: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The start time' })
                      .exactOptional(),
                    endTs: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The end time' })
                      .exactOptional(),
                    zoneId: z.int().meta({ description: 'The zone id' }).exactOptional(),
                    entrances: z
                      .int()
                      .meta({ description: 'The number of entrances' })
                      .exactOptional(),
                    averageCount: z
                      .float32()
                      .meta({ description: 'The average count' })
                      .exactOptional(),
                  }),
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
    validator('param', z.object({ serial: z.string() })),
    validator('query', z.object({ objectType: z.enum(['person', 'vehicle']).exactOptional() })),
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
                z.array(
                  z.object({
                    id: z.string().meta({ description: 'The zone ID' }).exactOptional(),
                    type: z.string().meta({ description: 'The zone type' }).exactOptional(),
                    label: z.string().meta({ description: 'The zone label' }).exactOptional(),
                    regionOfInterest: z
                      .object({
                        x0: z.string().meta({ description: 'The x0 coordinate' }).exactOptional(),
                        y0: z.string().meta({ description: 'The y0 coordinate' }).exactOptional(),
                        x1: z.string().meta({ description: 'The x1 coordinate' }).exactOptional(),
                        y1: z.string().meta({ description: 'The y1 coordinate' }).exactOptional(),
                      })
                      .meta({ description: 'The region of interest' })
                      .exactOptional(),
                  }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.array(
                  z.object({
                    startTs: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The start time' })
                      .exactOptional(),
                    endTs: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'The end time' })
                      .exactOptional(),
                    entrances: z
                      .int()
                      .meta({ description: 'The number of entrances' })
                      .exactOptional(),
                    averageCount: z
                      .float32()
                      .meta({ description: 'The average count' })
                      .exactOptional(),
                  }),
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
    validator('param', z.object({ serial: z.string(), zoneId: z.string() })),
    validator(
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
    describeRoute({
      description: 'Generate a video clip of up to 5 minutes long.',
      operationId: 'clipDeviceCamera',
      responses: {
        '202': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  url: z.string().meta({ description: 'Url for the snapshot' }).exactOptional(),
                  expiry: z
                    .string()
                    .meta({ description: 'Expiration details for snapshot image access' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return custom analytics settings for a camera',
      operationId: 'getDeviceCameraCustomAnalytics',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether custom analytics is enabled' })
                    .exactOptional(),
                  artifactId: z
                    .string()
                    .meta({ description: 'Custom analytics artifact ID' })
                    .exactOptional(),
                  parameters: z
                    .array(
                      z.object({
                        name: z
                          .string()
                          .meta({ description: 'Name of the parameter' })
                          .exactOptional(),
                        value: z
                          .float32()
                          .meta({ description: 'Value of the parameter' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Parameters for the custom analytics workload' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Whether custom analytics is enabled' })
                    .exactOptional(),
                  artifactId: z
                    .string()
                    .meta({ description: 'Custom analytics artifact ID' })
                    .exactOptional(),
                  parameters: z
                    .array(
                      z.object({
                        name: z
                          .string()
                          .meta({ description: 'Name of the parameter' })
                          .exactOptional(),
                        value: z
                          .float32()
                          .meta({ description: 'Value of the parameter' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Parameters for the custom analytics workload' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
                z.object({
                  url: z.string().meta({ description: 'Url for the snapshot' }).exactOptional(),
                  expiry: z
                    .string()
                    .meta({ description: 'Expiration details for snapshot image access' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Returns quality and retention settings for the given camera',
      operationId: 'getDeviceCameraQualityAndRetention',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  profileId: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Quality and retention profile ID; null if not using a profile',
                    })
                    .exactOptional(),
                  motionBasedRetentionEnabled: z
                    .boolean()
                    .meta({ description: 'Whether motion-based retention is enabled' })
                    .exactOptional(),
                  audioRecordingEnabled: z
                    .boolean()
                    .meta({ description: 'Whether audio recording is enabled' })
                    .exactOptional(),
                  restrictedBandwidthModeEnabled: z
                    .boolean()
                    .meta({ description: 'Whether restricted bandwidth mode is enabled' })
                    .exactOptional(),
                  quality: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        "Video quality; null when the camera's stored configuration cannot be decoded into a documented quality value",
                    })
                    .exactOptional(),
                  resolution: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        "Video resolution; null when the camera's stored configuration cannot be decoded into a documented resolution value",
                    })
                    .exactOptional(),
                  motionDetectorVersion: z
                    .int()
                    .meta({ description: 'Motion detector version' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  profileId: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Quality and retention profile ID; null if not using a profile',
                    })
                    .exactOptional(),
                  motionBasedRetentionEnabled: z
                    .boolean()
                    .meta({ description: 'Whether motion-based retention is enabled' })
                    .exactOptional(),
                  audioRecordingEnabled: z
                    .boolean()
                    .meta({ description: 'Whether audio recording is enabled' })
                    .exactOptional(),
                  restrictedBandwidthModeEnabled: z
                    .boolean()
                    .meta({ description: 'Whether restricted bandwidth mode is enabled' })
                    .exactOptional(),
                  quality: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        "Video quality; null when the camera's stored configuration cannot be decoded into a documented quality value",
                    })
                    .exactOptional(),
                  resolution: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        "Video resolution; null when the camera's stored configuration cannot be decoded into a documented resolution value",
                    })
                    .exactOptional(),
                  motionDetectorVersion: z
                    .int()
                    .meta({ description: 'Motion detector version' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Returns sense settings for a given camera',
      operationId: 'getDeviceCameraSense',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  senseEnabled: z
                    .boolean()
                    .meta({ description: 'Whether MV Sense is enabled on the camera' })
                    .exactOptional(),
                  mqttBrokerId: z
                    .string()
                    .nullable()
                    .meta({ description: 'ID of the MQTT broker; null if MQTT is disabled' })
                    .exactOptional(),
                  mqttTopics: z
                    .array(z.string())
                    .meta({ description: 'MQTT topics the camera publishes to' })
                    .exactOptional(),
                  audioDetection: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether audio detection is enabled' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Audio detection configuration' })
                    .exactOptional(),
                  detectionModelId: z
                    .string()
                    .nullable()
                    .meta({ description: 'ID of the object detection model' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  senseEnabled: z
                    .boolean()
                    .meta({ description: 'Whether MV Sense is enabled on the camera' })
                    .exactOptional(),
                  mqttBrokerId: z
                    .string()
                    .nullable()
                    .meta({ description: 'ID of the MQTT broker; null if MQTT is disabled' })
                    .exactOptional(),
                  mqttTopics: z
                    .array(z.string())
                    .meta({ description: 'MQTT topics the camera publishes to' })
                    .exactOptional(),
                  audioDetection: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({ description: 'Whether audio detection is enabled' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Audio detection configuration' })
                    .exactOptional(),
                  detectionModelId: z
                    .string()
                    .nullable()
                    .meta({ description: 'ID of the object detection model' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Returns the MV Sense object detection model list for the given camera',
      operationId: 'getDeviceCameraSenseObjectDetectionModels',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    id: z.string().meta({ description: 'Model ID' }).exactOptional(),
                    description: z
                      .string()
                      .meta({ description: 'Model description' })
                      .exactOptional(),
                  }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  externalRtspEnabled: z
                    .boolean()
                    .meta({ description: 'Boolean indicating if external rtsp stream is exposed' })
                    .exactOptional(),
                  rtspUrl: z
                    .string()
                    .meta({
                      description:
                        'External rstp url. Will only be returned if external rtsp stream is exposed',
                    })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  externalRtspEnabled: z
                    .boolean()
                    .meta({ description: 'Boolean indicating if external rtsp stream is exposed' })
                    .exactOptional(),
                  rtspUrl: z
                    .string()
                    .meta({
                      description:
                        'External rstp url. Will only be returned if external rtsp stream is exposed',
                    })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
                z.object({
                  url: z
                    .string()
                    .meta({ description: 'URL to the camera video stream' })
                    .exactOptional(),
                  visionUrl: z
                    .string()
                    .meta({ description: 'URL to the Meraki Vision camera view' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator('query', z.object({ timestamp: z.iso.datetime({ offset: true }).exactOptional() })),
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
                z.object({
                  ids: z
                    .object({
                      primary: z
                        .string()
                        .meta({ description: 'Primary wireless profile ID' })
                        .exactOptional(),
                      secondary: z
                        .string()
                        .meta({ description: 'Secondary wireless profile ID' })
                        .exactOptional(),
                      backup: z
                        .string()
                        .meta({ description: 'Backup wireless profile ID' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IDs of assigned wireless profiles' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  ids: z
                    .object({
                      primary: z
                        .string()
                        .meta({ description: 'Primary wireless profile ID' })
                        .exactOptional(),
                      secondary: z
                        .string()
                        .meta({ description: 'Secondary wireless profile ID' })
                        .exactOptional(),
                      backup: z
                        .string()
                        .meta({ description: 'Backup wireless profile ID' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IDs of assigned wireless profiles' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Update the enablement of the geolocation feature for a device',
      operationId: 'updateDeviceCellularGeolocations',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  enabled: z
                    .boolean()
                    .meta({
                      description: 'Indicates whether geolocation is enabled for the device',
                    })
                    .exactOptional(),
                }),
              ),
              example: { enabled: true },
            },
          },
        },
      },
      summary: 'Update the enablement of the geolocation feature for a device',
      tags: ['devices', 'configure', 'cellular', 'geolocations'],
    }),
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return the SIM and APN configurations for a cellular device.',
      operationId: 'getDeviceCellularSims',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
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
                        iccid: z
                          .string()
                          .meta({ description: 'Integrated Circuit Card Identification Number' })
                          .exactOptional(),
                        imsi: z
                          .string()
                          .meta({ description: 'International Mobile Subscriber Identity' })
                          .exactOptional(),
                        msisdn: z
                          .string()
                          .meta({
                            description: 'Mobile Station Integrated Services Digital Network',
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
                        status: z
                          .enum([
                            'PIN required',
                            'PUK required',
                            'active',
                            'inserted',
                            'not inserted',
                            'standby',
                            'unknown',
                          ])
                          .meta({ description: 'Status of the SIM card.' })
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
                          .default([])
                          .meta({
                            description:
                              'APN configurations. If empty, the default APN will be used.',
                          })
                          .exactOptional(),
                        ips: z
                          .array(
                            z.object({
                              translation: z
                                .object({
                                  type: z
                                    .literal('464XLAT')
                                    .meta({
                                      description:
                                        "IP translation mechanism. Only '464XLAT' is currently supported.",
                                    })
                                    .exactOptional(),
                                  status: z
                                    .enum(['active', 'inactive', 'unknown'])
                                    .meta({
                                      description:
                                        'Observed runtime 464XLAT state for this cellular data connection.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description:
                                    'IP translation state for this cellular data connection.',
                                })
                                .exactOptional(),
                            }),
                          )
                          .default([])
                          .meta({
                            description: 'IP configurations for each cellular data connection.',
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
                        .meta({ description: 'Failover to secondary SIM' })
                        .exactOptional(),
                      timeout: z
                        .int()
                        .meta({ description: 'Failover timeout in seconds' })
                        .exactOptional(),
                    })
                    .meta({ description: 'SIM Failover settings.' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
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
                        iccid: z
                          .string()
                          .meta({ description: 'Integrated Circuit Card Identification Number' })
                          .exactOptional(),
                        imsi: z
                          .string()
                          .meta({ description: 'International Mobile Subscriber Identity' })
                          .exactOptional(),
                        msisdn: z
                          .string()
                          .meta({
                            description: 'Mobile Station Integrated Services Digital Network',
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
                        status: z
                          .enum([
                            'PIN required',
                            'PUK required',
                            'active',
                            'inserted',
                            'not inserted',
                            'standby',
                            'unknown',
                          ])
                          .meta({ description: 'Status of the SIM card.' })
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
                          .default([])
                          .meta({
                            description:
                              'APN configurations. If empty, the default APN will be used.',
                          })
                          .exactOptional(),
                        ips: z
                          .array(
                            z.object({
                              translation: z
                                .object({
                                  type: z
                                    .literal('464XLAT')
                                    .meta({
                                      description:
                                        "IP translation mechanism. Only '464XLAT' is currently supported.",
                                    })
                                    .exactOptional(),
                                  status: z
                                    .enum(['active', 'inactive', 'unknown'])
                                    .meta({
                                      description:
                                        'Observed runtime 464XLAT state for this cellular data connection.',
                                    })
                                    .exactOptional(),
                                })
                                .meta({
                                  description:
                                    'IP translation state for this cellular data connection.',
                                })
                                .exactOptional(),
                            }),
                          )
                          .default([])
                          .meta({
                            description: 'IP configurations for each cellular data connection.',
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
                        .meta({ description: 'Failover to secondary SIM' })
                        .exactOptional(),
                      timeout: z
                        .int()
                        .meta({ description: 'Failover timeout in seconds' })
                        .exactOptional(),
                    })
                    .meta({ description: 'SIM Failover settings.' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Update the cellular band masks for a device',
      operationId: 'createDeviceCellularUplinksBandsMasksUpdate',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  bySlot: z
                    .array(
                      z.object({
                        slot: z
                          .enum(['sim1', 'sim2', 'sim3'])
                          .meta({ description: 'SIM slot identifier' })
                          .exactOptional(),
                        bySignalType: z
                          .array(
                            z.object({
                              type: z
                                .enum(['5GNSA', '5GSA', 'LTE'])
                                .meta({ description: 'Cellular connection type' })
                                .exactOptional(),
                              masked: z
                                .array(z.string())
                                .meta({
                                  description:
                                    "List of masked band identifiers. For LTE use bands identifiers like '30', for 5G use band identifiers like 'n30', or 'all' when all bands are masked. Maximum 256 bands per signal type.",
                                })
                                .exactOptional(),
                              enabled: z
                                .array(z.string())
                                .meta({
                                  description:
                                    "List of enabled band identifiers.  For LTE use bands identifiers like '30' and for 5G use band identifiers like 'n30'. Maximum 256 bands per signal type.",
                                })
                                .exactOptional(),
                              supported: z
                                .array(z.string())
                                .meta({
                                  description:
                                    "List of supported band identifiers. For LTE use bands identifiers like '30' and for 5G use band identifiers like 'n30'. Maximum 256 bands per signal type.",
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({
                            description:
                              'Signal settings for the SIM. Maximum 3 signal types per SIM slot.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'SIMs associated with the device. Maximum 3 SIM slots per device.',
                    })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Show the LAN Settings of a MG',
      operationId: 'getDeviceCellularGatewayLan',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  deviceName: z.string().meta({ description: 'Name of the MG.' }).exactOptional(),
                  deviceLanIp: z.string().meta({ description: 'Lan IP of the MG' }).exactOptional(),
                  deviceSubnet: z
                    .string()
                    .meta({ description: 'Subnet configuration of the MG.' })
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
                            description:
                              'The IP address you want to assign to a specific server or device',
                          })
                          .exactOptional(),
                        mac: z
                          .string()
                          .meta({
                            description:
                              'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'list of all fixed IP assignments for a single MG' })
                    .exactOptional(),
                  reservedIpRanges: z
                    .array(
                      z.object({
                        start: z
                          .string()
                          .meta({
                            description: 'Starting IP included in the reserved range of IPs',
                          })
                          .exactOptional(),
                        end: z
                          .string()
                          .meta({ description: 'Ending IP included in the reserved range of IPs' })
                          .exactOptional(),
                        comment: z
                          .string()
                          .meta({ description: 'Comment explaining the reserved IP range' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'list of all reserved IP ranges for a single MG' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  deviceName: z.string().meta({ description: 'Name of the MG.' }).exactOptional(),
                  deviceLanIp: z.string().meta({ description: 'Lan IP of the MG' }).exactOptional(),
                  deviceSubnet: z
                    .string()
                    .meta({ description: 'Subnet configuration of the MG.' })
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
                            description:
                              'The IP address you want to assign to a specific server or device',
                          })
                          .exactOptional(),
                        mac: z
                          .string()
                          .meta({
                            description:
                              'The MAC address of the server or device that hosts the internal resource that you wish to receive the specified IP address',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'list of all fixed IP assignments for a single MG' })
                    .exactOptional(),
                  reservedIpRanges: z
                    .array(
                      z.object({
                        start: z
                          .string()
                          .meta({
                            description: 'Starting IP included in the reserved range of IPs',
                          })
                          .exactOptional(),
                        end: z
                          .string()
                          .meta({ description: 'Ending IP included in the reserved range of IPs' })
                          .exactOptional(),
                        comment: z
                          .string()
                          .meta({ description: 'Comment explaining the reserved IP range' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'list of all reserved IP ranges for a single MG' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Returns the port forwarding rules for a single MG.',
      operationId: 'getDeviceCellularGatewayPortForwardingRules',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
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
                          })
                          .exactOptional(),
                        publicPort: z
                          .string()
                          .meta({
                            description:
                              'A port or port ranges that will be forwarded to the host on the LAN',
                          })
                          .exactOptional(),
                        localPort: z
                          .string()
                          .meta({
                            description:
                              'A port or port ranges that will receive the forwarded traffic from the WAN',
                          })
                          .exactOptional(),
                        allowedIps: z
                          .array(z.string())
                          .meta({
                            description:
                              'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
                          })
                          .exactOptional(),
                        protocol: z.string().meta({ description: 'TCP or UDP' }).exactOptional(),
                        access: z
                          .string()
                          .meta({
                            description:
                              '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'An array of port forwarding params' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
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
                          })
                          .exactOptional(),
                        publicPort: z
                          .string()
                          .meta({
                            description:
                              'A port or port ranges that will be forwarded to the host on the LAN',
                          })
                          .exactOptional(),
                        localPort: z
                          .string()
                          .meta({
                            description:
                              'A port or port ranges that will receive the forwarded traffic from the WAN',
                          })
                          .exactOptional(),
                        allowedIps: z
                          .array(z.string())
                          .meta({
                            description:
                              'An array of ranges of WAN IP addresses that are allowed to make inbound connections on the specified ports or port ranges.',
                          })
                          .exactOptional(),
                        protocol: z.string().meta({ description: 'TCP or UDP' }).exactOptional(),
                        access: z
                          .string()
                          .meta({
                            description:
                              '`any` or `restricted`. Specify the right to make inbound connections on the specified ports or port ranges. If `restricted`, a list of allowed IPs is mandatory.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'An array of port forwarding params' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
                z.object({
                  message: z
                    .string()
                    .meta({ description: 'Human-readable outcome' })
                    .exactOptional(),
                  result: z
                    .object({
                      certificate: z
                        .object({
                          id: z.string().meta({ description: 'Certificate ID' }).exactOptional(),
                        })
                        .meta({ description: 'Certificate reference' })
                        .exactOptional(),
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                      feature: z
                        .object({
                          type: z
                            .enum(['openroaming', 'radsec', 'zigbee'])
                            .meta({ description: 'Feature type' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Feature this certificate served' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Revoked certificate details' }),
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
    validator('param', z.object({ serial: z.string(), certificateSerial: z.string() })),
    validator(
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
                z.array(
                  z.object({
                    id: z.string().meta({ description: 'The ID of the client' }).exactOptional(),
                    mac: z
                      .string()
                      .meta({ description: 'The MAC address of the client' })
                      .exactOptional(),
                    description: z
                      .string()
                      .meta({ description: 'Short description of the client' })
                      .exactOptional(),
                    mdnsName: z
                      .string()
                      .meta({ description: "The client's MDNS name" })
                      .exactOptional(),
                    dhcpHostname: z
                      .string()
                      .meta({ description: "The client's DHCP hostname" })
                      .exactOptional(),
                    user: z
                      .string()
                      .meta({ description: "The client user's name" })
                      .exactOptional(),
                    ip: z
                      .string()
                      .meta({ description: 'The IP address of the client' })
                      .exactOptional(),
                    vlan: z
                      .string()
                      .meta({
                        description:
                          'The client-assigned name of the VLAN the client is connected to',
                      })
                      .exactOptional(),
                    namedVlan: z
                      .string()
                      .meta({
                        description:
                          'The owner-assigned name of the VLAN the client is connected to',
                      })
                      .exactOptional(),
                    switchport: z
                      .string()
                      .meta({
                        description:
                          'The name of the switchport with clients on it, if the device is a switch',
                      })
                      .exactOptional(),
                    adaptivePolicyGroup: z
                      .string()
                      .meta({ description: 'A description of the adaptive policy group' })
                      .exactOptional(),
                    usage: z
                      .object({
                        sent: z
                          .float32()
                          .meta({ description: 'Usage sent by the client' })
                          .exactOptional(),
                        recv: z
                          .float32()
                          .meta({ description: 'Usage received by the client' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Client usage data for sent and received' })
                      .exactOptional(),
                  }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
                z.object({
                  arpTableId: z
                    .string()
                    .meta({
                      description:
                        'Id of the ARP table request. Used to check the status of the request.',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description: 'GET this url to check the status of your ARP table request.',
                    })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                    })
                    .meta({ description: 'ARP table request parameters' })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the ARP table request.' })
                    .exactOptional(),
                  callback: z
                    .object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description:
                            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                        })
                        .exactOptional(),
                      status: z
                        .string()
                        .meta({ description: 'The status of the callback' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Information for callback used to send back results' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return an ARP table live tool job.',
      operationId: 'getDeviceLiveToolsArpTable',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  arpTableId: z
                    .string()
                    .meta({
                      description:
                        'Id of the ARP table request. Used to check the status of the request.',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description: 'GET this url to check the status of your ARP table request.',
                    })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                    })
                    .meta({ description: 'ARP table request parameters' })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the ARP table request.' })
                    .exactOptional(),
                  entries: z
                    .array(
                      z.object({
                        ip: z
                          .string()
                          .meta({ description: 'The IP address of the ARP table entry' })
                          .exactOptional(),
                        mac: z
                          .string()
                          .meta({ description: 'The MAC address of the ARP table entry' })
                          .exactOptional(),
                        vlanId: z
                          .int()
                          .nullable()
                          .meta({
                            description:
                              'The VLAN ID of the ARP table entry. This is null for Meraki wireless devices, or for ARP table entries that do not belong to a VLAN.',
                          })
                          .exactOptional(),
                        interface: z
                          .string()
                          .nullable()
                          .meta({
                            description:
                              'The interface name of the ARP table entry, such as Vlan1, Port-channel2, or GigabitEthernet1/0/1. This is null for non-Catalyst switches as well as Meraki wireless devices.',
                          })
                          .exactOptional(),
                        lastUpdatedAt: z.iso
                          .datetime({ offset: true })
                          .nullable()
                          .meta({
                            description:
                              'Time of the last update of the ARP table entry. This is null for Meraki wireless devices.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'The ARP table entries' })
                    .exactOptional(),
                  error: z
                    .string()
                    .nullable()
                    .meta({ description: 'An error message for a failed execution' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string(), arpTableId: z.string() })),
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
                z.object({
                  cableTestId: z
                    .string()
                    .meta({
                      description:
                        'Id of the cable test request. Used to check the status of the request.',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description: 'GET this url to check the status of your cable test request.',
                    })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                      ports: z
                        .array(z.string())
                        .meta({
                          description: 'A list of ports for which to perform the cable test.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Cable test request parameters' })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the cable test request.' })
                    .exactOptional(),
                  callback: z
                    .object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description:
                            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                        })
                        .exactOptional(),
                      status: z
                        .string()
                        .meta({ description: 'The status of the callback' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Information for callback used to send back results' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return a cable test live tool job.',
      operationId: 'getDeviceLiveToolsCableTest',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  cableTestId: z
                    .string()
                    .meta({
                      description:
                        'Id of the cable test request. Used to check the status of the request.',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description: 'GET this url to check the status of your cable test request.',
                    })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                      ports: z
                        .array(z.string())
                        .meta({
                          description: 'A list of ports for which to perform the cable test.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Cable test request parameters' })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the cable test request.' })
                    .exactOptional(),
                  results: z
                    .array(
                      z.object({
                        port: z
                          .string()
                          .meta({ description: 'The port for which the test was performed.' })
                          .exactOptional(),
                        status: z
                          .enum(['down', 'error', 'in-progress', 'up'])
                          .meta({
                            description:
                              'The current status of the port. If the cable test is still being performed on the port, "in-progress" is used. If an error occurred during the cable test, "error" is used and the error property will be populated.',
                          })
                          .exactOptional(),
                        speedMbps: z
                          .int()
                          .meta({
                            description:
                              'Speed in Mbps.  A speed of 0 indicates the port is down or the port speed is automatic.',
                          })
                          .exactOptional(),
                        error: z
                          .string()
                          .meta({
                            description:
                              'If an error occurred during the cable test, the error message will be populated here.',
                          })
                          .exactOptional(),
                        pairs: z
                          .array(
                            z.object({
                              index: z
                                .union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)])
                                .meta({ description: 'The index of the twisted pair tested.' })
                                .exactOptional(),
                              status: z
                                .enum([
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
                                ])
                                .meta({
                                  description: 'The test result of the twisted pair tested.',
                                })
                                .exactOptional(),
                              lengthMeters: z
                                .int()
                                .meta({ description: 'The detected length of the twisted pair.' })
                                .exactOptional(),
                            }),
                          )
                          .meta({ description: 'Results for each twisted pair within the cable.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'Results of the cable test request, one for each requested port.',
                    })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ description: 'An error message for a failed execution' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string(), id: z.string() })),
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
                z.object({
                  ledsBlinkId: z
                    .string()
                    .meta({ description: 'ID of led blink job' })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description: 'GET this url to check the status of your leds blink request',
                    })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the leds blink request' })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                      duration: z
                        .int()
                        .meta({ description: 'The duration to blink leds in seconds' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The parameters of the leds blink request' })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({
                      description: 'An error message for a failed Blink LEDs execution, if present',
                    })
                    .exactOptional(),
                  callback: z
                    .object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description:
                            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                        })
                        .exactOptional(),
                      status: z
                        .string()
                        .meta({ description: 'The status of the callback' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Information for callback used to send back results' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return a blink LEDs job',
      operationId: 'getDeviceLiveToolsLedsBlink',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ledsBlinkId: z
                    .string()
                    .meta({ description: 'ID of led blink job' })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description: 'GET this url to check the status of your leds blink request',
                    })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the leds blink request' })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                      duration: z
                        .int()
                        .meta({ description: 'The duration to blink leds in seconds' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The parameters of the leds blink request' })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({
                      description: 'An error message for a failed Blink LEDs execution, if present',
                    })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string(), ledsBlinkId: z.string() })),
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
                z.object({
                  macTableId: z
                    .string()
                    .meta({
                      description:
                        'ID of the MAC table request. Used to check the status of the request.',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description: 'GET this url to check the status of your MAC table request.',
                    })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                      mac: z
                        .string()
                        .meta({
                          description:
                            "MAC address used to filter MAC table entries. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'MAC table request parameters' })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the MAC table request.' })
                    .exactOptional(),
                  callback: z
                    .object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description:
                            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                        })
                        .exactOptional(),
                      status: z
                        .string()
                        .meta({ description: 'The status of the callback' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Information for callback used to send back results' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return a MAC table live tool job.',
      operationId: 'getDeviceLiveToolsMacTable',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  macTableId: z
                    .string()
                    .meta({
                      description:
                        'ID of the MAC table request. Used to check the status of the request.',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description: 'GET this url to check the status of your MAC table request.',
                    })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                      mac: z
                        .string()
                        .meta({
                          description:
                            "MAC address used to filter MAC table entries. Must be a colon-delimited six-octet MAC address, for example '00:11:22:a0:b1:c2'. Matching is case-insensitive.",
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'MAC table request parameters' })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the MAC table request.' })
                    .exactOptional(),
                  entries: z
                    .array(
                      z.object({
                        mac: z
                          .string()
                          .meta({ description: 'The MAC address of the MAC entry' })
                          .exactOptional(),
                        port: z
                          .string()
                          .meta({ description: 'The name of the interface of the MAC entry' })
                          .exactOptional(),
                        vlanId: z
                          .int()
                          .meta({ description: 'The vlan id of the MAC entry' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'MAC address table entries' })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ description: 'An error message for a failed execution' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string(), macTableId: z.string() })),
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
                z.object({
                  multicastRoutingId: z
                    .string()
                    .meta({
                      description:
                        'ID of the Multicast routing request. Used to check the status of the request.',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description:
                        'GET this URL to check the status of your Multicast routing request.',
                    })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Multicast routing request parameters' })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the Multicast routing request.' })
                    .exactOptional(),
                  callback: z
                    .object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description:
                            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                        })
                        .exactOptional(),
                      status: z
                        .string()
                        .meta({ description: 'The status of the callback' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Information for callback used to send back results' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return a Multicast routing live tool job.',
      operationId: 'getDeviceLiveToolsMulticastRouting',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  multicastRoutingId: z
                    .string()
                    .meta({
                      description:
                        'ID of the Multicast routing request. Used to check the status of the request.',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description:
                        'GET this URL to check the status of your Multicast routing request.',
                    })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Multicast routing request parameters' })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the Multicast routing request.' })
                    .exactOptional(),
                  interfaces: z
                    .array(
                      z.object({
                        ip: z
                          .string()
                          .meta({ description: 'Interface IP address' })
                          .exactOptional(),
                        name: z.string().meta({ description: 'Interface name' }).exactOptional(),
                        vrf: z
                          .string()
                          .meta({
                            description:
                              'VRF name for the interface. Included on networks with IOS XE 17.18 or higher',
                          })
                          .exactOptional(),
                        vrfType: z
                          .string()
                          .meta({
                            description:
                              'VRF type for the interface. Included on networks with IOS XE 17.18 or higher',
                          })
                          .exactOptional(),
                        ipVersion: z
                          .string()
                          .meta({
                            description:
                              'IP version for the interface. Included on networks with IOS XE 17.18 or higher',
                          })
                          .exactOptional(),
                        subnet: z
                          .string()
                          .meta({ description: 'Subnet containing the interface' })
                          .exactOptional(),
                        flags: z
                          .array(z.enum(['DISABLED', 'DOWN', 'DR', 'DVMRP', 'NO-NBR', 'PIM']))
                          .meta({ description: 'List of flags (unordered)' })
                          .exactOptional(),
                        neighbors: z
                          .array(z.string())
                          .meta({ description: 'Array of PIM Neighbor IP Addresses' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'The interfaces that have PIM enabled' })
                    .exactOptional(),
                  routes: z
                    .array(
                      z.object({
                        source: z
                          .string()
                          .meta({ description: 'Source IP or "Any"' })
                          .exactOptional(),
                        group: z.string().meta({ description: 'Group IP address' }).exactOptional(),
                        vrf: z
                          .string()
                          .meta({
                            description:
                              'VRF name for the route. Included on networks with IOS XE 17.18 or higher',
                          })
                          .exactOptional(),
                        ipVersion: z
                          .string()
                          .meta({
                            description:
                              'IP version for the route. Included on networks with IOS XE 17.18 or higher',
                          })
                          .exactOptional(),
                        rendezvousPoint: z
                          .string()
                          .meta({ description: 'IP address of the rendezvous point' })
                          .exactOptional(),
                        incomingInterfaceName: z
                          .string()
                          .meta({
                            description: 'Name of the Virtual Interface traffic is arriving on',
                          })
                          .exactOptional(),
                        outgoingInterfaceNames: z
                          .array(z.string())
                          .meta({ description: 'Array of outgoing Virtual Interface names' })
                          .exactOptional(),
                        flags: z
                          .array(
                            z.enum([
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
                          )
                          .meta({ description: 'List of flags (unordered)' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'The multicast routes' })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ description: 'Description of the error.' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string(), multicastRoutingId: z.string() })),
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
                z.object({
                  pingId: z
                    .string()
                    .meta({ description: 'Id to check the status of your ping request.' })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({ description: 'GET this url to check the status of your ping request.' })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                      target: z
                        .string()
                        .meta({ description: 'IP address or FQDN to ping' })
                        .exactOptional(),
                      count: z
                        .int()
                        .meta({ description: 'Number of pings to send. [1..5], default 5' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Ping request parameters' })
                    .exactOptional(),
                  status: z
                    .string()
                    .meta({ description: 'Status of the ping request.' })
                    .exactOptional(),
                  callback: z
                    .object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description:
                            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                        })
                        .exactOptional(),
                      status: z
                        .string()
                        .meta({ description: 'The status of the callback' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Information for callback used to send back results' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
                z.object({
                  pingId: z
                    .string()
                    .meta({ description: 'Id to check the status of your ping request.' })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({ description: 'GET this url to check the status of your ping request.' })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                      target: z
                        .string()
                        .meta({ description: 'IP address or FQDN to ping' })
                        .exactOptional(),
                      count: z
                        .int()
                        .meta({ description: 'Number of pings to send. [1..5], default 5' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Ping request parameters' })
                    .exactOptional(),
                  status: z
                    .string()
                    .meta({ description: 'Status of the ping request.' })
                    .exactOptional(),
                  results: z
                    .object({
                      sent: z.int().meta({ description: 'Number of packets sent' }).exactOptional(),
                      received: z
                        .int()
                        .meta({ description: 'Number of packets received' })
                        .exactOptional(),
                      loss: z
                        .object({
                          percentage: z
                            .float32()
                            .meta({ description: 'Percentage of packets lost' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Lost packets' })
                        .exactOptional(),
                      latencies: z
                        .object({
                          minimum: z
                            .float32()
                            .meta({ description: 'Minimum latency' })
                            .exactOptional(),
                          average: z
                            .float32()
                            .meta({ description: 'Average latency' })
                            .exactOptional(),
                          maximum: z
                            .float32()
                            .meta({ description: 'Maximum latency' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Packet latency stats' })
                        .exactOptional(),
                      replies: z
                        .array(
                          z.object({
                            sequenceId: z
                              .int()
                              .meta({ description: 'Sequence ID of the packet' })
                              .exactOptional(),
                            size: z
                              .int()
                              .meta({ description: 'Size of the packet in bytes' })
                              .exactOptional(),
                            latency: z
                              .float32()
                              .meta({ description: 'Latency of the packet in milliseconds' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Received packets' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Results of the ping request.' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string(), id: z.string() })),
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
                z.object({
                  pingId: z
                    .string()
                    .meta({ description: 'Id to check the status of your ping request.' })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({ description: 'GET this url to check the status of your ping request.' })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                      count: z
                        .int()
                        .meta({ description: 'Number of pings to send. [1..5], default 5' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Ping request parameters' })
                    .exactOptional(),
                  status: z
                    .string()
                    .meta({ description: 'Status of the ping request.' })
                    .exactOptional(),
                  callback: z
                    .object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description:
                            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                        })
                        .exactOptional(),
                      status: z
                        .string()
                        .meta({ description: 'The status of the callback' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Information for callback used to send back results' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
                z.object({
                  pingId: z
                    .string()
                    .meta({ description: 'Id to check the status of your ping request.' })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({ description: 'GET this url to check the status of your ping request.' })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                      count: z
                        .int()
                        .meta({ description: 'Number of pings to send. [1..5], default 5' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Ping request parameters' })
                    .exactOptional(),
                  status: z
                    .string()
                    .meta({ description: 'Status of the ping request.' })
                    .exactOptional(),
                  results: z
                    .object({
                      sent: z.int().meta({ description: 'Number of packets sent' }).exactOptional(),
                      received: z
                        .int()
                        .meta({ description: 'Number of packets received' })
                        .exactOptional(),
                      loss: z
                        .object({
                          percentage: z
                            .float32()
                            .meta({ description: 'Percentage of packets lost' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Lost packets' })
                        .exactOptional(),
                      latencies: z
                        .object({
                          minimum: z
                            .float32()
                            .meta({ description: 'Minimum latency' })
                            .exactOptional(),
                          average: z
                            .float32()
                            .meta({ description: 'Average latency' })
                            .exactOptional(),
                          maximum: z
                            .float32()
                            .meta({ description: 'Maximum latency' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Packet latency stats' })
                        .exactOptional(),
                      replies: z
                        .array(
                          z.object({
                            sequenceId: z
                              .int()
                              .meta({ description: 'Sequence ID of the packet' })
                              .exactOptional(),
                            size: z
                              .int()
                              .meta({ description: 'Size of the packet in bytes' })
                              .exactOptional(),
                            latency: z
                              .float32()
                              .meta({ description: 'Latency of the packet in milliseconds' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Received packets' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Results of the ping request.' })
                    .exactOptional(),
                  callback: z
                    .object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description:
                            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                        })
                        .exactOptional(),
                      status: z
                        .string()
                        .meta({ description: 'The status of the callback' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Information for callback used to send back results' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string(), id: z.string() })),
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
                z.object({
                  cyclePortId: z
                    .string()
                    .meta({ description: 'ID of the cycle port request' })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description: 'GET this URL to check the status of your cycle port request.',
                    })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                      ports: z
                        .array(z.string())
                        .meta({ description: 'A list of ports to cycle' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Cycle port request parameters' })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the cycle port request' })
                    .exactOptional(),
                  callback: z
                    .object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description:
                            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                        })
                        .exactOptional(),
                      status: z
                        .string()
                        .meta({ description: 'The status of the callback' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Information for callback used to send back results' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return a cycle port live tool job.',
      operationId: 'getDeviceLiveToolsPortsCycle',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  cyclePortId: z
                    .string()
                    .meta({ description: 'ID of the cycle port request' })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description: 'GET this URL to check the status of your cycle port request.',
                    })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                      ports: z
                        .array(z.string())
                        .meta({ description: 'A list of ports to cycle' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Cycle port request parameters' })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the cycle port request' })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({
                      description: 'An error message for a failed cycle port execution, if present',
                    })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string(), id: z.string() })),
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
                z.object({
                  jobId: z
                    .string()
                    .meta({
                      description:
                        'Id of the port status request. Used to check the status of the request.',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description: 'GET this url to check the status of your port status request.',
                    })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Port status request parameters' })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the port status request.' })
                    .exactOptional(),
                  callback: z
                    .object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description:
                            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                        })
                        .exactOptional(),
                      status: z
                        .string()
                        .meta({ description: 'The status of the callback' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Information for callback used to send back results' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return a port status live tool job.',
      operationId: 'getDeviceLiveToolsPortsStatus',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  jobId: z
                    .string()
                    .meta({
                      description:
                        'Id of the port status request. Used to check the status of the request.',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description: 'GET this url to check the status of your port status request.',
                    })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Port status request parameters' })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the port status request.' })
                    .exactOptional(),
                  results: z
                    .array(
                      z.object({
                        portId: z
                          .int()
                          .meta({ description: 'The identifier for the port' })
                          .exactOptional(),
                        interface: z
                          .object({
                            name: z
                              .string()
                              .meta({ description: 'The full interface identifier for this port' })
                              .exactOptional(),
                            slot: z
                              .int()
                              .meta({ description: 'The slot for this port' })
                              .exactOptional(),
                            subslot: z
                              .int()
                              .meta({ description: 'The subslot for this port' })
                              .exactOptional(),
                            number: z
                              .int()
                              .meta({ description: 'The leaf interface number for this port' })
                              .exactOptional(),
                          })
                          .meta({
                            description: 'The structured interface identifier for this port',
                          })
                          .exactOptional(),
                        speed: z
                          .string()
                          .meta({ description: 'The negotiated port speed' })
                          .exactOptional(),
                        status: z
                          .enum(['connected', 'disconnected'])
                          .meta({ description: 'The current link status of the port' })
                          .exactOptional(),
                        duplex: z
                          .boolean()
                          .meta({ description: 'Whether the port is in full-duplex mode' })
                          .exactOptional(),
                        enabled: z
                          .boolean()
                          .meta({ description: 'Whether the port is administratively enabled' })
                          .exactOptional(),
                        power: z
                          .object({
                            isDrawing: z
                              .boolean()
                              .meta({ description: 'Whether the port is drawing power' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Power state of the port' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Port status results' })
                    .exactOptional(),
                  errors: z
                    .array(z.string())
                    .meta({ description: 'Any errors encountered while retrieving port status' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string(), jobId: z.string() })),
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
                z.object({
                  jobId: z
                    .string()
                    .meta({
                      description:
                        'Id of the power usage request. Used to check the status of the request.',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description: 'GET this url to check the status of your power usage request.',
                    })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Power usage request parameters' })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the power usage request.' })
                    .exactOptional(),
                  callback: z
                    .object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description:
                            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                        })
                        .exactOptional(),
                      status: z
                        .string()
                        .meta({ description: 'The status of the callback' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Information for callback used to send back results' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
                z.object({
                  jobId: z
                    .string()
                    .meta({
                      description:
                        'Id of the power usage request. Used to check the status of the request.',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description: 'GET this url to check the status of your power usage request.',
                    })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Power usage request parameters' })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the power usage request.' })
                    .exactOptional(),
                  results: z
                    .object({
                      instant: z
                        .float32()
                        .meta({
                          description:
                            'Instantaneous device power usage measured when this job result was generated.',
                        })
                        .exactOptional(),
                      peak: z
                        .float32()
                        .meta({
                          description: 'Highest device power usage observed since the last reboot.',
                        })
                        .exactOptional(),
                      budget: z
                        .float32()
                        .meta({
                          description:
                            'Total power reserved for the device, defined by hardware and system specifications.',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'Power values, in watts, reported by the device for this job result.',
                    })
                    .exactOptional(),
                  errors: z
                    .array(z.string())
                    .meta({
                      description: 'Any errors encountered while retrieving power usage details',
                    })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string(), jobId: z.string() })),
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
                z.object({
                  jobId: z
                    .string()
                    .meta({
                      description:
                        'ID of the route details request. Used to check the status of the request.',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description:
                        'GET this URL to check the status of your route details request.',
                    })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number.' })
                        .exactOptional(),
                      type: z
                        .literal('BGP')
                        .meta({
                          description:
                            "The route type to inspect. The only supported value is 'BGP'.",
                        })
                        .exactOptional(),
                      vrf: z
                        .object({
                          name: z
                            .string()
                            .meta({ description: 'The name of the route VRF.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'The route VRF to inspect.' })
                        .exactOptional(),
                      destination: z
                        .object({
                          subnet: z
                            .string()
                            .meta({ description: 'The destination subnet in CIDR format.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'The route destination to inspect.' })
                        .exactOptional(),
                      nextHop: z
                        .object({
                          address: z
                            .string()
                            .meta({ description: 'The IP address of the next hop.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'The next hop to inspect.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Route details request parameters.' })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the route details request.' })
                    .exactOptional(),
                  callback: z
                    .object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description:
                            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                        })
                        .exactOptional(),
                      status: z
                        .string()
                        .meta({ description: 'The status of the callback' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Information for callback used to send back results' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return a route details live tool job for a device.',
      operationId: 'getDeviceLiveToolsRouteDetail',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  jobId: z
                    .string()
                    .meta({
                      description:
                        'ID of the route details request. Used to check the status of the request.',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description:
                        'GET this URL to check the status of your route details request.',
                    })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number.' })
                        .exactOptional(),
                      type: z
                        .literal('BGP')
                        .meta({
                          description:
                            "The route type to inspect. The only supported value is 'BGP'.",
                        })
                        .exactOptional(),
                      vrf: z
                        .object({
                          name: z
                            .string()
                            .meta({ description: 'The name of the route VRF.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'The route VRF to inspect.' })
                        .exactOptional(),
                      destination: z
                        .object({
                          subnet: z
                            .string()
                            .meta({ description: 'The destination subnet in CIDR format.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'The route destination to inspect.' })
                        .exactOptional(),
                      nextHop: z
                        .object({
                          address: z
                            .string()
                            .meta({ description: 'The IP address of the next hop.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'The next hop to inspect.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Route details request parameters.' })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the route details request.' })
                    .exactOptional(),
                  results: z
                    .object({
                      isActive: z
                        .boolean()
                        .meta({ description: 'Whether the device reports the route as active.' })
                        .exactOptional(),
                      bgp: z
                        .object({
                          type: z
                            .enum(['EBGP', 'IBGP'])
                            .meta({ description: 'The BGP route type reported by the device.' })
                            .exactOptional(),
                          metrics: z
                            .object({
                              localPreference: z
                                .int()
                                .meta({
                                  description:
                                    'Value reported by the device to choose preferred exit paths within an autonomous system. Higher values are preferred.',
                                })
                                .exactOptional(),
                              multiExitDiscriminator: z
                                .int()
                                .meta({
                                  description:
                                    'Value reported by the device to influence inbound traffic from neighboring autonomous systems. Lower values are preferred.',
                                })
                                .exactOptional(),
                              weight: z
                                .int()
                                .meta({
                                  description:
                                    'Cisco-proprietary value reported by the device to choose a local route path. Higher values are preferred.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'BGP route metrics reported by the device.' })
                            .exactOptional(),
                          autonomousSystem: z
                            .object({
                              path: z
                                .array(z.int())
                                .meta({
                                  description:
                                    'The BGP autonomous system path reported by the device. When multiple values are present, they are ordered from the most recently prepended AS — typically the neighboring AS — toward the originating AS.',
                                })
                                .exactOptional(),
                            })
                            .meta({
                              description: 'BGP autonomous system details reported by the device.',
                            })
                            .exactOptional(),
                          communities: z
                            .object({
                              extended: z
                                .array(z.string())
                                .meta({
                                  description:
                                    'Extended BGP community values reported by the device.',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'BGP community details reported by the device.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'BGP route details returned by the device.' })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'Route details returned by the device for this job result.',
                    })
                    .exactOptional(),
                  errors: z
                    .array(z.string())
                    .meta({ description: 'Any errors encountered while retrieving route details.' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string(), jobId: z.string() })),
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
                z.object({
                  lookupId: z
                    .string()
                    .meta({
                      description:
                        'Id of the route table lookup request. Used to check the status of the request.',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description:
                        'GET this url to check the status of your routing table lookup request.',
                    })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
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
                              description:
                                'The destination IP address to find a longest prefix match route',
                            })
                            .exactOptional(),
                          subnet: z
                            .string()
                            .meta({
                              description:
                                'The destination subnet in CIDR format to find matching routes',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The destination details to lookup' })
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
                        .meta({
                          description: 'Virtual routing and forwarding (VRF) search criteria',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Routing table lookup request parameters' })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the routing table lookup request.' })
                    .exactOptional(),
                  callback: z
                    .object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description:
                            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                        })
                        .exactOptional(),
                      status: z
                        .string()
                        .meta({ description: 'The status of the callback' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Information for callback used to send back results' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
                z.object({
                  lookupId: z
                    .string()
                    .meta({
                      description:
                        'Id of the route table lookup request. Used to check the status of the request.',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description:
                        'GET this url to check the status of your routing table lookup request.',
                    })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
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
                              description:
                                'The destination IP address to find a longest prefix match route',
                            })
                            .exactOptional(),
                          subnet: z
                            .string()
                            .meta({
                              description:
                                'The destination subnet in CIDR format to find matching routes',
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The destination details to lookup' })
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
                        .meta({
                          description: 'Virtual routing and forwarding (VRF) search criteria',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Routing table lookup request parameters' })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the routing table lookup request.' })
                    .exactOptional(),
                  entries: z
                    .array(
                      z.object({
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
                        subnet: z
                          .string()
                          .meta({ description: 'The subnet of the route in CIDR format' })
                          .exactOptional(),
                        nextHops: z
                          .array(
                            z.object({
                              number: z
                                .int()
                                .meta({
                                  description:
                                    'The priority of the next hop starting from 0. Lower numbers indicate higher priority.',
                                })
                                .exactOptional(),
                              address: z
                                .string()
                                .meta({ description: 'The IP address of the next hop' })
                                .exactOptional(),
                              vlan: z
                                .object({
                                  id: z.string().meta({ description: 'VLAN ID' }).exactOptional(),
                                  name: z
                                    .string()
                                    .meta({ description: 'VLAN name' })
                                    .exactOptional(),
                                })
                                .meta({ description: 'The VLAN associated with this next hop' })
                                .exactOptional(),
                              vpn: z
                                .object({
                                  peer: z
                                    .object({
                                      id: z
                                        .string()
                                        .meta({ description: 'The Network ID of the VPN peer' })
                                        .exactOptional(),
                                      name: z
                                        .string()
                                        .meta({ description: 'The name of the VPN peer' })
                                        .exactOptional(),
                                    })
                                    .meta({ description: 'The VPN peer details' })
                                    .exactOptional(),
                                })
                                .meta({
                                  description:
                                    'The VPN peer details, if the next hop is a VPN peer',
                                })
                                .exactOptional(),
                            }),
                          )
                          .meta({
                            description:
                              'Ordered list of ECMP(Equal cost multiple path) next hops for the destination subnet',
                          })
                          .exactOptional(),
                        ipVersion: z
                          .enum(['ipv4', 'ipv6'])
                          .meta({ description: "The IP version of the route'" })
                          .exactOptional(),
                        vrf: z
                          .object({
                            name: z.string().meta({ description: 'VRF name' }).exactOptional(),
                          })
                          .meta({ description: 'The VRF details for the route' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Routing table entries that match the search criteria' })
                    .exactOptional(),
                  errors: z
                    .array(z.string())
                    .meta({ description: 'An error message for a failed execution' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string(), id: z.string() })),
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
                z.object({
                  summaryId: z
                    .string()
                    .meta({
                      description:
                        'Id of the route table summary request. Used to check the status of the request.',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description:
                        'GET this url to check the status of your routing table summary request.',
                    })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the routing table summary request.' })
                    .exactOptional(),
                  callback: z
                    .object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description:
                            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                        })
                        .exactOptional(),
                      status: z
                        .string()
                        .meta({ description: 'The status of the callback' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Information for callback used to send back results' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
                z.object({
                  summaryId: z
                    .string()
                    .meta({
                      description:
                        'Id of the route table summary request. Used to check the status of the request.',
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description:
                        'GET this url to check the status of your routing table summary request.',
                    })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the routing table summary request.' })
                    .exactOptional(),
                  counts: z
                    .object({
                      total: z
                        .int()
                        .meta({ description: 'Total number of routes in the routing table' })
                        .exactOptional(),
                      byVrf: z
                        .array(
                          z.object({
                            name: z
                              .string()
                              .meta({ description: 'Name of the VRF' })
                              .exactOptional(),
                            byProtocol: z
                              .object({
                                ipv4: z
                                  .object({
                                    total: z
                                      .int()
                                      .meta({
                                        description: 'The total IPv4 route count in the VRF',
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'The IPv4 counts in the VRF' })
                                  .exactOptional(),
                                ipv6: z
                                  .object({
                                    total: z
                                      .int()
                                      .meta({
                                        description: 'The total IPv6 route count in the VRF',
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'The IPv6 counts in the VRF' })
                                  .exactOptional(),
                              })
                              .meta({ description: 'Routing table counts by protocol' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Routing table counts by VRF' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Routing table summary counts' })
                    .exactOptional(),
                  errors: z
                    .array(z.string())
                    .meta({ description: 'An error message for a failed execution' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string(), id: z.string() })),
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
                z.object({
                  throughputTestId: z
                    .string()
                    .meta({ description: 'ID of throughput test job' })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description:
                        'GET this url to check the status of your throughput test request',
                    })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the throughput test request' })
                    .exactOptional(),
                  result: z
                    .object({
                      speeds: z
                        .object({
                          downstream: z
                            .float32()
                            .meta({ description: 'Shows the download speed from shard (Mbps)' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Shows the speeds (Mbps)' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Result of the throughput test request' })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The parameters of the throughput test request' })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ description: 'Description of the error.' })
                    .exactOptional(),
                  callback: z
                    .object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description:
                            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                        })
                        .exactOptional(),
                      status: z
                        .string()
                        .meta({ description: 'The status of the callback' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Information for callback used to send back results' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return a throughput test job',
      operationId: 'getDeviceLiveToolsThroughputTest',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  throughputTestId: z
                    .string()
                    .meta({ description: 'ID of throughput test job' })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description:
                        'GET this url to check the status of your throughput test request',
                    })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the throughput test request' })
                    .exactOptional(),
                  result: z
                    .object({
                      speeds: z
                        .object({
                          downstream: z
                            .float32()
                            .meta({ description: 'Shows the download speed from shard (Mbps)' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Shows the speeds (Mbps)' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Result of the throughput test request' })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The parameters of the throughput test request' })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ description: 'Description of the error.' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string(), throughputTestId: z.string() })),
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
                z.object({
                  wakeOnLanId: z
                    .string()
                    .meta({ description: 'ID of the Wake-on-LAN job' })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({ description: 'GET this url to check the status of your ping request' })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the Wake-on-LAN request' })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                      vlanId: z
                        .int()
                        .meta({ description: "The target's VLAN (1 to 4094)" })
                        .exactOptional(),
                      mac: z
                        .string()
                        .meta({ description: "The target's MAC address" })
                        .exactOptional(),
                    })
                    .meta({ description: 'The parameters of the Wake-on-LAN request' })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ description: 'An error message for a failed execution' })
                    .exactOptional(),
                  callback: z
                    .object({
                      id: z
                        .string()
                        .meta({
                          description:
                            'The ID of the callback. To check the status of the callback, use this ID in a request to /webhooks/callbacks/statuses/{id}',
                        })
                        .exactOptional(),
                      url: z
                        .string()
                        .meta({
                          description:
                            'The callback URL for the webhook target. This was either provided in the original request or comes from a configured webhook receiver',
                        })
                        .exactOptional(),
                      status: z
                        .string()
                        .meta({ description: 'The status of the callback' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Information for callback used to send back results' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return a Wake-on-LAN job',
      operationId: 'getDeviceLiveToolsWakeOnLan',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  wakeOnLanId: z
                    .string()
                    .meta({ description: 'ID of the Wake-on-LAN job' })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({ description: 'GET this url to check the status of your ping request' })
                    .exactOptional(),
                  status: z
                    .enum(['complete', 'failed', 'new', 'ready', 'running', 'scheduled'])
                    .meta({ description: 'Status of the Wake-on-LAN request' })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                      vlanId: z
                        .int()
                        .meta({ description: "The target's VLAN (1 to 4094)" })
                        .exactOptional(),
                      mac: z
                        .string()
                        .meta({ description: "The target's MAC address" })
                        .exactOptional(),
                    })
                    .meta({ description: 'The parameters of the Wake-on-LAN request' })
                    .exactOptional(),
                  error: z
                    .string()
                    .meta({ description: 'An error message for a failed execution' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string(), wakeOnLanId: z.string() })),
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
                z.object({
                  sourceMac: z.string().meta({ description: 'Source MAC address' }).exactOptional(),
                  ports: z
                    .record(
                      z.string(),
                      z
                        .object({
                          lldp: z
                            .object({
                              systemName: z
                                .string()
                                .meta({ description: 'Device system name' })
                                .exactOptional(),
                              systemDescription: z
                                .string()
                                .meta({ description: 'Device system description' })
                                .exactOptional(),
                              portId: z
                                .string()
                                .meta({ description: 'ID for the port' })
                                .exactOptional(),
                              chassisId: z
                                .string()
                                .meta({ description: 'Chassis ID' })
                                .exactOptional(),
                              managementVlan: z
                                .int()
                                .meta({ description: 'Management VLAN' })
                                .exactOptional(),
                              portVlan: z.int().meta({ description: 'Port VLAN' }).exactOptional(),
                              managementAddress: z
                                .string()
                                .meta({ description: 'Management IP address' })
                                .exactOptional(),
                              portDescription: z
                                .string()
                                .meta({ description: 'Port description' })
                                .exactOptional(),
                              systemCapabilities: z
                                .string()
                                .meta({ description: 'System capabilities' })
                                .exactOptional(),
                              sourcePort: z
                                .string()
                                .meta({ description: 'Source port' })
                                .exactOptional(),
                            })
                            .meta({ description: 'lldp information' })
                            .exactOptional(),
                          cdp: z
                            .object({
                              platform: z
                                .string()
                                .meta({ description: 'Platform' })
                                .exactOptional(),
                              deviceId: z
                                .string()
                                .meta({ description: 'ID for the device' })
                                .exactOptional(),
                              model: z
                                .string()
                                .meta({ description: 'Model for the device' })
                                .exactOptional(),
                              version: z
                                .string()
                                .meta({ description: 'Version for the device' })
                                .exactOptional(),
                              portId: z
                                .string()
                                .meta({ description: 'ID for the port' })
                                .exactOptional(),
                              nativeVlan: z
                                .int()
                                .meta({ description: 'Native VLAN' })
                                .exactOptional(),
                              vtpManagementDomain: z
                                .string()
                                .meta({ description: 'VTP management domain' })
                                .exactOptional(),
                              capabilities: z
                                .string()
                                .meta({ description: 'Capabilities' })
                                .exactOptional(),
                              address: z
                                .string()
                                .meta({ description: 'Management IP address' })
                                .exactOptional(),
                              sourcePort: z
                                .string()
                                .meta({ description: 'Source port' })
                                .exactOptional(),
                            })
                            .meta({ description: 'cdp information' })
                            .exactOptional(),
                          deviceMac: z
                            .string()
                            .meta({ description: 'MAC address for the device' })
                            .exactOptional(),
                          device: z
                            .object({
                              url: z
                                .string()
                                .meta({ description: 'Dashboard Url for the device' })
                                .exactOptional(),
                            })
                            .meta({ description: 'Associated device information' })
                            .exactOptional(),
                        })
                        .meta({ description: 'lldp and/or cdp information, keyed by port' }),
                    )
                    .meta({ description: 'Mapping of ports to lldp and/or cdp information' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.array(
                  z.object({
                    startTime: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Start time of the sample' })
                      .exactOptional(),
                    endTime: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'End time of the sample' })
                      .exactOptional(),
                    lossPercent: z
                      .float32()
                      .meta({ description: 'Percentage of packets lost' })
                      .exactOptional(),
                    latencyMs: z
                      .float32()
                      .meta({ description: 'Latency in milliseconds' })
                      .exactOptional(),
                    goodput: z
                      .int()
                      .meta({ description: 'Number of useful information bits delivered' })
                      .exactOptional(),
                    jitter: z
                      .float32()
                      .meta({ description: 'Jitter, in milliseconds' })
                      .exactOptional(),
                  }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return the management interface settings for a device',
      operationId: 'getDeviceManagementInterface',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ddnsHostnames: z
                    .object({
                      activeDdnsHostname: z
                        .string()
                        .meta({ description: 'Active dynamic DNS hostname.' })
                        .exactOptional(),
                      ddnsHostnameWan1: z
                        .string()
                        .meta({ description: 'WAN 1 dynamic DNS hostname.' })
                        .exactOptional(),
                      ddnsHostnameWan2: z
                        .string()
                        .meta({ description: 'WAN 2 dynamic DNS hostname.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Dynamic DNS hostnames.' })
                    .exactOptional(),
                  wan1: z
                    .object({
                      wanEnabled: z
                        .string()
                        .meta({
                          description:
                            "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                        })
                        .exactOptional(),
                      usingStaticIp: z
                        .boolean()
                        .meta({
                          description:
                            'Configure the interface to have static IP settings or use DHCP.',
                        })
                        .exactOptional(),
                      staticIp: z
                        .string()
                        .meta({ description: 'The IP the device should use on the WAN.' })
                        .exactOptional(),
                      staticSubnetMask: z
                        .string()
                        .meta({ description: 'The subnet mask for the WAN.' })
                        .exactOptional(),
                      staticGatewayIp: z
                        .string()
                        .meta({ description: 'The IP of the gateway on the WAN.' })
                        .exactOptional(),
                      staticDns: z
                        .array(z.string())
                        .meta({ description: 'Up to two DNS IPs.' })
                        .exactOptional(),
                      vlan: z
                        .int()
                        .meta({
                          description:
                            'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                        })
                        .exactOptional(),
                      vrf: z
                        .object({
                          name: z
                            .string()
                            .nullable()
                            .meta({ description: 'The name of the VRF.' })
                            .exactOptional(),
                        })
                        .nullable()
                        .meta({
                          description:
                            'VRF associated with the management interface. If not provided, the default VRF is used.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'WAN 1 settings' })
                    .exactOptional(),
                  wan2: z
                    .object({
                      wanEnabled: z
                        .string()
                        .meta({
                          description:
                            "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                        })
                        .exactOptional(),
                      usingStaticIp: z
                        .boolean()
                        .meta({
                          description:
                            'Configure the interface to have static IP settings or use DHCP.',
                        })
                        .exactOptional(),
                      staticIp: z
                        .string()
                        .meta({ description: 'The IP the device should use on the WAN.' })
                        .exactOptional(),
                      staticSubnetMask: z
                        .string()
                        .meta({ description: 'The subnet mask for the WAN.' })
                        .exactOptional(),
                      staticGatewayIp: z
                        .string()
                        .meta({ description: 'The IP of the gateway on the WAN.' })
                        .exactOptional(),
                      staticDns: z
                        .array(z.string())
                        .meta({ description: 'Up to two DNS IPs.' })
                        .exactOptional(),
                      vlan: z
                        .int()
                        .meta({
                          description:
                            'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                        })
                        .exactOptional(),
                      vrf: z
                        .object({
                          name: z
                            .string()
                            .nullable()
                            .meta({ description: 'The name of the VRF.' })
                            .exactOptional(),
                        })
                        .nullable()
                        .meta({
                          description:
                            'VRF associated with the management interface. If not provided, the default VRF is used.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'WAN 2 settings (only for MX devices)' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  ddnsHostnames: z
                    .object({
                      activeDdnsHostname: z
                        .string()
                        .meta({ description: 'Active dynamic DNS hostname.' })
                        .exactOptional(),
                      ddnsHostnameWan1: z
                        .string()
                        .meta({ description: 'WAN 1 dynamic DNS hostname.' })
                        .exactOptional(),
                      ddnsHostnameWan2: z
                        .string()
                        .meta({ description: 'WAN 2 dynamic DNS hostname.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Dynamic DNS hostnames.' })
                    .exactOptional(),
                  wan1: z
                    .object({
                      wanEnabled: z
                        .string()
                        .meta({
                          description:
                            "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                        })
                        .exactOptional(),
                      usingStaticIp: z
                        .boolean()
                        .meta({
                          description:
                            'Configure the interface to have static IP settings or use DHCP.',
                        })
                        .exactOptional(),
                      staticIp: z
                        .string()
                        .meta({ description: 'The IP the device should use on the WAN.' })
                        .exactOptional(),
                      staticSubnetMask: z
                        .string()
                        .meta({ description: 'The subnet mask for the WAN.' })
                        .exactOptional(),
                      staticGatewayIp: z
                        .string()
                        .meta({ description: 'The IP of the gateway on the WAN.' })
                        .exactOptional(),
                      staticDns: z
                        .array(z.string())
                        .meta({ description: 'Up to two DNS IPs.' })
                        .exactOptional(),
                      vlan: z
                        .int()
                        .meta({
                          description:
                            'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                        })
                        .exactOptional(),
                      vrf: z
                        .object({
                          name: z
                            .string()
                            .nullable()
                            .meta({ description: 'The name of the VRF.' })
                            .exactOptional(),
                        })
                        .nullable()
                        .meta({
                          description:
                            'VRF associated with the management interface. If not provided, the default VRF is used.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'WAN 1 settings' })
                    .exactOptional(),
                  wan2: z
                    .object({
                      wanEnabled: z
                        .string()
                        .meta({
                          description:
                            "Enable or disable the interface (only for MX devices). Valid values are 'enabled', 'disabled', and 'not configured'.",
                        })
                        .exactOptional(),
                      usingStaticIp: z
                        .boolean()
                        .meta({
                          description:
                            'Configure the interface to have static IP settings or use DHCP.',
                        })
                        .exactOptional(),
                      staticIp: z
                        .string()
                        .meta({ description: 'The IP the device should use on the WAN.' })
                        .exactOptional(),
                      staticSubnetMask: z
                        .string()
                        .meta({ description: 'The subnet mask for the WAN.' })
                        .exactOptional(),
                      staticGatewayIp: z
                        .string()
                        .meta({ description: 'The IP of the gateway on the WAN.' })
                        .exactOptional(),
                      staticDns: z
                        .array(z.string())
                        .meta({ description: 'Up to two DNS IPs.' })
                        .exactOptional(),
                      vlan: z
                        .int()
                        .meta({
                          description:
                            'The VLAN that management traffic should be tagged with. Applies whether usingStaticIp is true or false.',
                        })
                        .exactOptional(),
                      vrf: z
                        .object({
                          name: z
                            .string()
                            .nullable()
                            .meta({ description: 'The name of the VRF.' })
                            .exactOptional(),
                        })
                        .nullable()
                        .meta({
                          description:
                            'VRF associated with the management interface. If not provided, the default VRF is used.',
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'WAN 2 settings (only for MX devices)' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
                z.object({
                  success: z
                    .boolean()
                    .meta({ description: 'Shows the success of the reboot' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.array(
                  z.object({
                    commandId: z
                      .string()
                      .meta({ description: 'ID to check the status of the command request' })
                      .exactOptional(),
                    createdAt: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Time when the command was triggered' })
                      .exactOptional(),
                    completedAt: z.iso
                      .datetime({ offset: true })
                      .meta({ description: 'Time when the command was completed' })
                      .exactOptional(),
                    createdBy: z
                      .object({
                        adminId: z
                          .string()
                          .meta({ description: 'ID of the admin' })
                          .exactOptional(),
                        name: z.string().meta({ description: 'Name of the admin' }).exactOptional(),
                        email: z
                          .string()
                          .meta({ description: 'Email of the admin' })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'Information about the admin who triggered the command',
                      })
                      .exactOptional(),
                    operation: z
                      .enum([
                        'cycleDownstreamPower',
                        'disableDownstreamPower',
                        'enableDownstreamPower',
                        'refreshData',
                      ])
                      .meta({ description: 'Operation run on the sensor' })
                      .exactOptional(),
                    status: z
                      .enum(['completed', 'failed', 'in_progress', 'pending'])
                      .meta({ description: 'Status of the command request' })
                      .exactOptional(),
                    errors: z
                      .array(z.string())
                      .meta({ description: 'Array of errors if failed' })
                      .exactOptional(),
                  }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Sends a command to a sensor',
      operationId: 'createDeviceSensorCommand',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  commandId: z
                    .string()
                    .meta({ description: 'ID to check the status of the command request' })
                    .exactOptional(),
                  createdAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Time when the command was triggered' })
                    .exactOptional(),
                  completedAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Time when the command was completed' })
                    .exactOptional(),
                  createdBy: z
                    .object({
                      adminId: z.string().meta({ description: 'ID of the admin' }).exactOptional(),
                      name: z.string().meta({ description: 'Name of the admin' }).exactOptional(),
                      email: z.string().meta({ description: 'Email of the admin' }).exactOptional(),
                    })
                    .meta({ description: 'Information about the admin who triggered the command' })
                    .exactOptional(),
                  operation: z
                    .enum([
                      'cycleDownstreamPower',
                      'disableDownstreamPower',
                      'enableDownstreamPower',
                      'refreshData',
                    ])
                    .meta({ description: 'Operation run on the sensor' })
                    .exactOptional(),
                  status: z
                    .enum(['completed', 'failed', 'in_progress', 'pending'])
                    .meta({ description: 'Status of the command request' })
                    .exactOptional(),
                  errors: z
                    .array(z.string())
                    .meta({ description: 'Array of errors if failed' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: "Returns information about the command's execution, including the status",
      operationId: 'getDeviceSensorCommand',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  commandId: z
                    .string()
                    .meta({ description: 'ID to check the status of the command request' })
                    .exactOptional(),
                  createdAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Time when the command was triggered' })
                    .exactOptional(),
                  completedAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'Time when the command was completed' })
                    .exactOptional(),
                  createdBy: z
                    .object({
                      adminId: z.string().meta({ description: 'ID of the admin' }).exactOptional(),
                      name: z.string().meta({ description: 'Name of the admin' }).exactOptional(),
                      email: z.string().meta({ description: 'Email of the admin' }).exactOptional(),
                    })
                    .meta({ description: 'Information about the admin who triggered the command' })
                    .exactOptional(),
                  operation: z
                    .enum([
                      'cycleDownstreamPower',
                      'disableDownstreamPower',
                      'enableDownstreamPower',
                      'refreshData',
                    ])
                    .meta({ description: 'Operation run on the sensor' })
                    .exactOptional(),
                  status: z
                    .enum(['completed', 'failed', 'in_progress', 'pending'])
                    .meta({ description: 'Status of the command request' })
                    .exactOptional(),
                  errors: z
                    .array(z.string())
                    .meta({ description: 'Array of errors if failed' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string(), commandId: z.string() })),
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
                z.object({
                  livestream: z
                    .object({
                      relatedDevices: z
                        .array(
                          z.object({
                            serial: z
                              .string()
                              .meta({ description: 'The serial of the related device' })
                              .exactOptional(),
                            productType: z
                              .enum(['camera', 'sensor'])
                              .meta({ description: 'The product type of the related device' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'An array of the related devices for the role' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        "A role defined between an MT sensor and an MV camera that adds the camera's livestream to the sensor's details page. Snapshots from the camera will also appear in alert notifications that the sensor triggers.",
                    })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  livestream: z
                    .object({
                      relatedDevices: z
                        .array(
                          z.object({
                            serial: z
                              .string()
                              .meta({ description: 'The serial of the related device' })
                              .exactOptional(),
                            productType: z
                              .enum(['camera', 'sensor'])
                              .meta({ description: 'The product type of the related device' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'An array of the related devices for the role' })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        "A role defined between an MT sensor and an MV camera that adds the camera's livestream to the sensor's details page. Snapshots from the camera will also appear in alert notifications that the sensor triggers.",
                    })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'List the switch ports for a switch',
      operationId: 'getDeviceSwitchPorts',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    portId: z
                      .string()
                      .meta({ description: 'The identifier of the switch port.' })
                      .exactOptional(),
                    name: z
                      .string()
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
                      .meta({
                        description:
                          'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
                      })
                      .exactOptional(),
                    voiceVlan: z
                      .int()
                      .meta({
                        description:
                          'The voice VLAN of the switch port. Only applicable to access ports.',
                      })
                      .exactOptional(),
                    allowedVlans: z
                      .string()
                      .meta({
                        description:
                          'The VLANs allowed on the switch port. Only applicable to trunk ports.',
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
                    linkNegotiationCapabilities: z
                      .array(z.string())
                      .meta({ description: 'Available link speeds for the switch port.' })
                      .exactOptional(),
                    portScheduleId: z
                      .string()
                      .meta({
                        description:
                          'The ID of the port schedule. A value of null will clear the port schedule.',
                      })
                      .exactOptional(),
                    schedule: z
                      .object({
                        id: z
                          .string()
                          .meta({ description: 'The ID of the port schedule.' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'The name of the port schedule.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'The port schedule data.' })
                      .exactOptional(),
                    udld: z
                      .enum(['Alert only', 'Disabled', 'Enforce', 'N/A'])
                      .meta({
                        description:
                          'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
                      })
                      .exactOptional(),
                    accessPolicyType: z
                      .enum([
                        'Custom access policy',
                        'MAC allow list',
                        'Open',
                        'Sticky MAC allow list',
                      ])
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
                      .meta({
                        description:
                          'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
                      })
                      .exactOptional(),
                    adaptivePolicyGroup: z
                      .object({
                        id: z
                          .string()
                          .meta({ description: 'The ID of the adaptive policy group.' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'The name of the adaptive policy group.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'The adaptive policy group data of the port.' })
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
                          .meta({
                            description:
                              "When enabled, the ID of the port profile used to override the port's configuration.",
                          })
                          .exactOptional(),
                        iname: z
                          .string()
                          .meta({ description: 'When enabled, the IName of the profile.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Profile attributes' })
                      .exactOptional(),
                    module: z
                      .object({
                        model: z
                          .string()
                          .meta({ description: 'The model of the expansion module.' })
                          .exactOptional(),
                        serial: z
                          .string()
                          .meta({ description: 'The serial of the module.' })
                          .exactOptional(),
                        slot: z
                          .int()
                          .meta({ description: 'The slot number of the module.' })
                          .exactOptional(),
                      })
                      .meta({ description: 'Expansion module' })
                      .exactOptional(),
                    mirror: z
                      .object({
                        mode: z
                          .enum(['Destination port', 'Not mirroring traffic', 'Source port'])
                          .meta({
                            description:
                              "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Port mirror' })
                      .exactOptional(),
                    dot3az: z
                      .object({
                        enabled: z
                          .boolean()
                          .meta({
                            description: 'The Energy Efficient Ethernet status of the switch port.',
                          })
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
                        description:
                          'High speed port enablement settings for a high-speed logical port.',
                      })
                      .exactOptional(),
                  }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  ports: z
                    .array(z.string())
                    .meta({ description: 'List of switch ports' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return the status for all the ports of a switch',
      operationId: 'getDeviceSwitchPortsStatuses',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    portId: z
                      .string()
                      .meta({
                        description:
                          'The string identifier of this port on the switch. This is commonly just the port number but may contain additional identifying information such as the slot and module-type if the port is located on a port module.',
                      })
                      .exactOptional(),
                    enabled: z
                      .boolean()
                      .meta({ description: 'Whether the port is configured to be enabled.' })
                      .exactOptional(),
                    status: z
                      .enum(['Connected', 'Disabled', 'Disconnected'])
                      .meta({ description: 'The current connection status of the port.' })
                      .exactOptional(),
                    isUplink: z
                      .boolean()
                      .meta({ description: "Whether the port is the switch's uplink." })
                      .exactOptional(),
                    errors: z
                      .array(z.string())
                      .meta({ description: 'All errors present on the port.' })
                      .exactOptional(),
                    warnings: z
                      .array(z.string())
                      .meta({ description: 'All warnings present on the port.' })
                      .exactOptional(),
                    speed: z
                      .enum([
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
                      ])
                      .meta({
                        description:
                          'The current data transfer rate which the port is operating at.',
                      })
                      .exactOptional(),
                    duplex: z
                      .enum(['', 'full', 'half'])
                      .meta({ description: 'The current duplex of a connected port.' })
                      .exactOptional(),
                    spanningTree: z
                      .object({
                        statuses: z
                          .array(z.string())
                          .meta({
                            description: 'The current Spanning Tree Protocol statuses of the port.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'The Spanning Tree Protocol (STP) information of the connected device.',
                      })
                      .exactOptional(),
                    poe: z
                      .object({
                        isAllocated: z
                          .boolean()
                          .meta({ description: 'Whether the port is drawing power' })
                          .exactOptional(),
                      })
                      .meta({ description: 'PoE status of the port.' })
                      .exactOptional(),
                    usageInKb: z
                      .object({
                        total: z
                          .int()
                          .meta({
                            description:
                              'The total amount of data sent and received (in kilobytes).',
                          })
                          .exactOptional(),
                        sent: z
                          .int()
                          .meta({ description: 'The amount of data sent (in kilobytes).' })
                          .exactOptional(),
                        recv: z
                          .int()
                          .meta({ description: 'The amount of data received (in kilobytes).' })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'A breakdown of how many kilobytes have passed through this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
                      })
                      .exactOptional(),
                    cdp: z
                      .object({
                        systemName: z
                          .string()
                          .meta({ description: 'The system name.' })
                          .exactOptional(),
                        platform: z
                          .string()
                          .meta({ description: 'Identifies the hardware platform of the device.' })
                          .exactOptional(),
                        deviceId: z
                          .string()
                          .meta({ description: 'Identifies the device name.' })
                          .exactOptional(),
                        portId: z
                          .string()
                          .meta({
                            description: 'Identifies the port from which the CDP packet was sent.',
                          })
                          .exactOptional(),
                        nativeVlan: z
                          .int()
                          .meta({
                            description:
                              'Indicates, per interface, the assumed VLAN for untagged packets on the interface.',
                          })
                          .exactOptional(),
                        address: z
                          .string()
                          .meta({
                            description:
                              'Contains network addresses of both receiving and sending devices.',
                          })
                          .exactOptional(),
                        managementAddress: z
                          .string()
                          .meta({ description: "The device's management IP." })
                          .exactOptional(),
                        version: z
                          .string()
                          .meta({
                            description: 'Contains the device software release information.',
                          })
                          .exactOptional(),
                        vtpManagementDomain: z
                          .string()
                          .meta({
                            description:
                              'Advertises the configured VLAN Trunking Protocl (VTP)-management-domain name of the system.',
                          })
                          .exactOptional(),
                        capabilities: z
                          .string()
                          .meta({
                            description:
                              'Identifies the device type, which indicates the functional capabilities of the device.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'The Cisco Discovery Protocol (CDP) information of the connected device.',
                      })
                      .exactOptional(),
                    lldp: z
                      .object({
                        systemName: z
                          .string()
                          .meta({ description: "The device's system name." })
                          .exactOptional(),
                        systemDescription: z
                          .string()
                          .meta({ description: "The device's system description." })
                          .exactOptional(),
                        chassisId: z
                          .string()
                          .meta({ description: "The device's chassis ID." })
                          .exactOptional(),
                        portId: z
                          .string()
                          .meta({
                            description: 'Identifies the port from which the LLDP packet was sent',
                          })
                          .exactOptional(),
                        managementVlan: z
                          .int()
                          .meta({ description: "The device's management VLAN." })
                          .exactOptional(),
                        portVlan: z.int().meta({ description: "The port's VLAN." }).exactOptional(),
                        managementAddress: z
                          .string()
                          .meta({ description: "The device's management IP." })
                          .exactOptional(),
                        portDescription: z
                          .string()
                          .meta({
                            description:
                              'Description of the port from which the LLDP packet was sent.',
                          })
                          .exactOptional(),
                        systemCapabilities: z
                          .string()
                          .meta({
                            description:
                              'Identifies the device type, which indicates the functional capabilities of the device.',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'The Link Layer Discovery Protocol (LLDP) information of the connected device.',
                      })
                      .exactOptional(),
                    clientCount: z
                      .int()
                      .meta({ description: 'The number of clients connected through this port.' })
                      .exactOptional(),
                    powerUsageInWh: z
                      .float32()
                      .meta({
                        description:
                          'How much power (in watt-hours) has been delivered by this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
                      })
                      .exactOptional(),
                    trafficInKbps: z
                      .object({
                        total: z
                          .float32()
                          .meta({
                            description:
                              'The average speed of the data sent and received (in kilobits-per-second).',
                          })
                          .exactOptional(),
                        sent: z
                          .float32()
                          .meta({
                            description:
                              'The average speed of the data sent (in kilobits-per-second).',
                          })
                          .exactOptional(),
                        recv: z
                          .float32()
                          .meta({
                            description:
                              'The average speed of the data received (in kilobits-per-second).',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'A breakdown of the average speed of data that has passed through this port during the timespan. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
                      })
                      .exactOptional(),
                    securePort: z
                      .object({
                        enabled: z
                          .boolean()
                          .meta({ description: 'Whether Secure Port is turned on for this port.' })
                          .exactOptional(),
                        active: z
                          .boolean()
                          .meta({
                            description: 'Whether Secure Port is currently active for this port.',
                          })
                          .exactOptional(),
                        authenticationStatus: z
                          .enum([
                            'Authentication failure',
                            'Authentication in progress',
                            'Authentication successful',
                            'Authentication timed out',
                            'Disabled',
                            'Enabled',
                          ])
                          .meta({ description: 'The current Secure Port status.' })
                          .exactOptional(),
                        configOverrides: z
                          .object({
                            type: z
                              .enum(['access', 'dad', 'routed', 'stack', 'svl', 'trunk'])
                              .meta({
                                description:
                                  "The type of the  ('access', 'trunk', 'stack', 'routed', 'svl' or 'dad').",
                              })
                              .exactOptional(),
                            vlan: z
                              .int()
                              .meta({
                                description:
                                  'The VLAN of the . For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
                              })
                              .exactOptional(),
                            voiceVlan: z
                              .int()
                              .meta({
                                description:
                                  'The voice VLAN of the . Only applicable to access ports.',
                              })
                              .exactOptional(),
                            allowedVlans: z
                              .string()
                              .meta({
                                description:
                                  'The VLANs allowed on the . Only applicable to trunk ports.',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'The configuration overrides applied to this port when Secure Port is active.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'The Secure Port status of the port.' })
                      .exactOptional(),
                  }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return the packet counters for all the ports of a switch',
      operationId: 'getDeviceSwitchPortsStatusesPackets',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    portId: z
                      .string()
                      .meta({
                        description:
                          'The string identifier of this port on the switch. This is commonly just the port number but may contain additional identifying information such as the slot and module-type if the port is located on a port module.',
                      })
                      .exactOptional(),
                    packets: z
                      .array(
                        z.object({
                          desc: z
                            .string()
                            .meta({ description: 'The type of packets being counted.' })
                            .exactOptional(),
                          total: z
                            .int()
                            .meta({ description: 'The total count of sent and received packets.' })
                            .exactOptional(),
                          sent: z
                            .int()
                            .meta({
                              description:
                                'The total count of packets sent by the switch during the timespan.',
                            })
                            .exactOptional(),
                          recv: z
                            .int()
                            .meta({
                              description:
                                'The total count of packets received by the switch during the timespan.',
                            })
                            .exactOptional(),
                          ratePerSec: z
                            .object({
                              total: z
                                .int()
                                .meta({
                                  description:
                                    'The rate of all packets sent and received during the timespan',
                                })
                                .exactOptional(),
                              sent: z
                                .int()
                                .meta({
                                  description: 'The rate of packets sent during the timespan',
                                })
                                .exactOptional(),
                              recv: z
                                .int()
                                .meta({
                                  description: 'The rate of packets received during the timespan',
                                })
                                .exactOptional(),
                            })
                            .meta({ description: 'Packet rates measured in packets per second.' })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        description:
                          'The packet counts on the switch. Note that this data is collected periodically from the switch. Any data from the past five minutes may be incomplete.',
                      })
                      .exactOptional(),
                  }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return a switch port',
      operationId: 'getDeviceSwitchPort',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  portId: z
                    .string()
                    .meta({ description: 'The identifier of the switch port.' })
                    .exactOptional(),
                  name: z
                    .string()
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
                    .meta({
                      description:
                        'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
                    })
                    .exactOptional(),
                  voiceVlan: z
                    .int()
                    .meta({
                      description:
                        'The voice VLAN of the switch port. Only applicable to access ports.',
                    })
                    .exactOptional(),
                  allowedVlans: z
                    .string()
                    .meta({
                      description:
                        'The VLANs allowed on the switch port. Only applicable to trunk ports.',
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
                  linkNegotiationCapabilities: z
                    .array(z.string())
                    .meta({ description: 'Available link speeds for the switch port.' })
                    .exactOptional(),
                  portScheduleId: z
                    .string()
                    .meta({
                      description:
                        'The ID of the port schedule. A value of null will clear the port schedule.',
                    })
                    .exactOptional(),
                  schedule: z
                    .object({
                      id: z
                        .string()
                        .meta({ description: 'The ID of the port schedule.' })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ description: 'The name of the port schedule.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The port schedule data.' })
                    .exactOptional(),
                  udld: z
                    .enum(['Alert only', 'Disabled', 'Enforce', 'N/A'])
                    .meta({
                      description:
                        'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
                    })
                    .exactOptional(),
                  accessPolicyType: z
                    .enum([
                      'Custom access policy',
                      'MAC allow list',
                      'Open',
                      'Sticky MAC allow list',
                    ])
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
                    .meta({
                      description:
                        'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
                    })
                    .exactOptional(),
                  adaptivePolicyGroup: z
                    .object({
                      id: z
                        .string()
                        .meta({ description: 'The ID of the adaptive policy group.' })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ description: 'The name of the adaptive policy group.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The adaptive policy group data of the port.' })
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
                        .meta({
                          description:
                            "When enabled, the ID of the port profile used to override the port's configuration.",
                        })
                        .exactOptional(),
                      iname: z
                        .string()
                        .meta({ description: 'When enabled, the IName of the profile.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Profile attributes' })
                    .exactOptional(),
                  module: z
                    .object({
                      model: z
                        .string()
                        .meta({ description: 'The model of the expansion module.' })
                        .exactOptional(),
                      serial: z
                        .string()
                        .meta({ description: 'The serial of the module.' })
                        .exactOptional(),
                      slot: z
                        .int()
                        .meta({ description: 'The slot number of the module.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Expansion module' })
                    .exactOptional(),
                  mirror: z
                    .object({
                      mode: z
                        .enum(['Destination port', 'Not mirroring traffic', 'Source port'])
                        .meta({
                          description:
                            "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Port mirror' })
                    .exactOptional(),
                  dot3az: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({
                          description: 'The Energy Efficient Ethernet status of the switch port.',
                        })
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
                      description:
                        'High speed port enablement settings for a high-speed logical port.',
                    })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string(), portId: z.string() })),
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
                z.object({
                  portId: z
                    .string()
                    .meta({ description: 'The identifier of the switch port.' })
                    .exactOptional(),
                  name: z
                    .string()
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
                    .meta({
                      description:
                        'The VLAN of the switch port. For a trunk port, this is the native VLAN. A null value will clear the value set for trunk ports.',
                    })
                    .exactOptional(),
                  voiceVlan: z
                    .int()
                    .meta({
                      description:
                        'The voice VLAN of the switch port. Only applicable to access ports.',
                    })
                    .exactOptional(),
                  allowedVlans: z
                    .string()
                    .meta({
                      description:
                        'The VLANs allowed on the switch port. Only applicable to trunk ports.',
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
                  linkNegotiationCapabilities: z
                    .array(z.string())
                    .meta({ description: 'Available link speeds for the switch port.' })
                    .exactOptional(),
                  portScheduleId: z
                    .string()
                    .meta({
                      description:
                        'The ID of the port schedule. A value of null will clear the port schedule.',
                    })
                    .exactOptional(),
                  schedule: z
                    .object({
                      id: z
                        .string()
                        .meta({ description: 'The ID of the port schedule.' })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ description: 'The name of the port schedule.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The port schedule data.' })
                    .exactOptional(),
                  udld: z
                    .enum(['Alert only', 'Disabled', 'Enforce', 'N/A'])
                    .meta({
                      description:
                        'The action to take when Unidirectional Link is detected. For monitor-only Catalyst ports, N/A indicates UDLD is not configured and Disabled indicates UDLD is explicitly disabled. Default configuration is Alert only.',
                    })
                    .exactOptional(),
                  accessPolicyType: z
                    .enum([
                      'Custom access policy',
                      'MAC allow list',
                      'Open',
                      'Sticky MAC allow list',
                    ])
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
                    .meta({
                      description:
                        'The adaptive policy group ID that will be used to tag traffic through this switch port. This ID must pre-exist during the configuration, else needs to be created using adaptivePolicy/groups API. Cannot be applied to a port on a switch bound to profile.',
                    })
                    .exactOptional(),
                  adaptivePolicyGroup: z
                    .object({
                      id: z
                        .string()
                        .meta({ description: 'The ID of the adaptive policy group.' })
                        .exactOptional(),
                      name: z
                        .string()
                        .meta({ description: 'The name of the adaptive policy group.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The adaptive policy group data of the port.' })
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
                        .meta({
                          description:
                            "When enabled, the ID of the port profile used to override the port's configuration.",
                        })
                        .exactOptional(),
                      iname: z
                        .string()
                        .meta({ description: 'When enabled, the IName of the profile.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Profile attributes' })
                    .exactOptional(),
                  module: z
                    .object({
                      model: z
                        .string()
                        .meta({ description: 'The model of the expansion module.' })
                        .exactOptional(),
                      serial: z
                        .string()
                        .meta({ description: 'The serial of the module.' })
                        .exactOptional(),
                      slot: z
                        .int()
                        .meta({ description: 'The slot number of the module.' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Expansion module' })
                    .exactOptional(),
                  mirror: z
                    .object({
                      mode: z
                        .enum(['Destination port', 'Not mirroring traffic', 'Source port'])
                        .meta({
                          description:
                            "The port mirror mode. Can be one of ('Destination port', 'Source port' or 'Not mirroring traffic').",
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'Port mirror' })
                    .exactOptional(),
                  dot3az: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({
                          description: 'The Energy Efficient Ethernet status of the switch port.',
                        })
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
                      description:
                        'High speed port enablement settings for a high-speed logical port.',
                    })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string(), portId: z.string() })),
    validator(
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
                z.array(
                  z.object({
                    interfaceId: z.string().meta({ description: 'The ID' }).exactOptional(),
                    name: z.string().meta({ description: 'The name' }).exactOptional(),
                    mode: z
                      .enum(['loopback', 'oob_management', 'routed', 'vlan'])
                      .meta({ description: 'The mode' })
                      .exactOptional(),
                    subnet: z.string().meta({ description: 'IPv4 subnet' }).exactOptional(),
                    interfaceIp: z.string().meta({ description: 'IPv4 address' }).exactOptional(),
                    mtu: z.int().meta({ description: 'Interface MTU' }).exactOptional(),
                    serial: z.string().meta({ description: 'Device serial' }).exactOptional(),
                    switchPortId: z
                      .string()
                      .meta({ description: 'Switch Port ID when in Routed mode' })
                      .exactOptional(),
                    multicastRouting: z
                      .string()
                      .meta({ description: 'Multicast routing status' })
                      .exactOptional(),
                    vlanId: z.int().meta({ description: 'VLAN ID' }).exactOptional(),
                    uplinkV4: z
                      .boolean()
                      .meta({
                        description: 'When true, this interface is used as static IPv4 uplink',
                      })
                      .exactOptional(),
                    uplinkV6: z
                      .boolean()
                      .meta({
                        description: 'When true, this interface is used as static IPv6 uplink',
                      })
                      .exactOptional(),
                    ospfSettings: z
                      .object({
                        area: z.string().meta({ description: 'Area ID' }).exactOptional(),
                        cost: z.int().meta({ description: 'OSPF Cost' }).exactOptional(),
                        isPassiveEnabled: z
                          .boolean()
                          .meta({
                            description:
                              "Disable sending Hello packets on this interface's IPv4 area",
                          })
                          .exactOptional(),
                        networkType: z
                          .enum(['broadcast', 'point-to-point'])
                          .meta({ description: 'OSPF network type' })
                          .exactOptional(),
                      })
                      .meta({ description: 'IPv4 OSPF Settings' })
                      .exactOptional(),
                    ospfV3: z
                      .object({
                        area: z.string().meta({ description: 'Area ID' }).exactOptional(),
                        cost: z.int().meta({ description: 'OSPF Cost' }).exactOptional(),
                        isPassiveEnabled: z
                          .boolean()
                          .meta({
                            description:
                              "Disable sending Hello packets on this interface's IPv6 area",
                          })
                          .exactOptional(),
                        networkType: z
                          .enum(['broadcast', 'point-to-point'])
                          .meta({ description: 'OSPFv3 network type' })
                          .exactOptional(),
                      })
                      .meta({ description: 'IPv6 OSPF Settings' })
                      .exactOptional(),
                    ipv6: z
                      .object({
                        assignmentMode: z
                          .string()
                          .meta({ description: 'Assignment mode' })
                          .exactOptional(),
                        address: z.string().meta({ description: 'IPv6 address' }).exactOptional(),
                        prefix: z.string().meta({ description: 'IPv6 subnet' }).exactOptional(),
                        gateway: z.string().meta({ description: 'IPv6 gateway' }).exactOptional(),
                      })
                      .meta({ description: 'IPv6 addressing' })
                      .exactOptional(),
                    vrf: z
                      .object({
                        name: z
                          .string()
                          .meta({ description: 'The name of the VRF this interface belongs to' })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'VRF settings. Included on networks with IOS XE 17.18 or higher',
                      })
                      .exactOptional(),
                    loopback: z
                      .object({})
                      .meta({ description: 'Loopback Interface settings' })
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
                              .meta({
                                description: 'Minimum BFD receive interval in milliseconds.',
                              })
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
                    defaultGateway: z
                      .string()
                      .meta({ description: 'IPv4 default gateway' })
                      .exactOptional(),
                  }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Create a layer 3 interface for a switch',
      operationId: 'createDeviceSwitchRoutingInterface',
      responses: {
        '201': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  interfaceId: z.string().meta({ description: 'The ID' }).exactOptional(),
                  name: z.string().meta({ description: 'The name' }).exactOptional(),
                  mode: z
                    .enum(['loopback', 'oob_management', 'routed', 'vlan'])
                    .meta({ description: 'The mode' })
                    .exactOptional(),
                  subnet: z.string().meta({ description: 'IPv4 subnet' }).exactOptional(),
                  interfaceIp: z.string().meta({ description: 'IPv4 address' }).exactOptional(),
                  mtu: z.int().meta({ description: 'Interface MTU' }).exactOptional(),
                  serial: z.string().meta({ description: 'Device serial' }).exactOptional(),
                  switchPortId: z
                    .string()
                    .meta({ description: 'Switch Port ID when in Routed mode' })
                    .exactOptional(),
                  multicastRouting: z
                    .string()
                    .meta({ description: 'Multicast routing status' })
                    .exactOptional(),
                  vlanId: z.int().meta({ description: 'VLAN ID' }).exactOptional(),
                  uplinkV4: z
                    .boolean()
                    .meta({
                      description: 'When true, this interface is used as static IPv4 uplink',
                    })
                    .exactOptional(),
                  uplinkV6: z
                    .boolean()
                    .meta({
                      description: 'When true, this interface is used as static IPv6 uplink',
                    })
                    .exactOptional(),
                  ospfSettings: z
                    .object({
                      area: z.string().meta({ description: 'Area ID' }).exactOptional(),
                      cost: z.int().meta({ description: 'OSPF Cost' }).exactOptional(),
                      isPassiveEnabled: z
                        .boolean()
                        .meta({
                          description:
                            "Disable sending Hello packets on this interface's IPv4 area",
                        })
                        .exactOptional(),
                      networkType: z
                        .enum(['broadcast', 'point-to-point'])
                        .meta({ description: 'OSPF network type' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv4 OSPF Settings' })
                    .exactOptional(),
                  ospfV3: z
                    .object({
                      area: z.string().meta({ description: 'Area ID' }).exactOptional(),
                      cost: z.int().meta({ description: 'OSPF Cost' }).exactOptional(),
                      isPassiveEnabled: z
                        .boolean()
                        .meta({
                          description:
                            "Disable sending Hello packets on this interface's IPv6 area",
                        })
                        .exactOptional(),
                      networkType: z
                        .enum(['broadcast', 'point-to-point'])
                        .meta({ description: 'OSPFv3 network type' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv6 OSPF Settings' })
                    .exactOptional(),
                  ipv6: z
                    .object({
                      assignmentMode: z
                        .string()
                        .meta({ description: 'Assignment mode' })
                        .exactOptional(),
                      address: z.string().meta({ description: 'IPv6 address' }).exactOptional(),
                      prefix: z.string().meta({ description: 'IPv6 subnet' }).exactOptional(),
                      gateway: z.string().meta({ description: 'IPv6 gateway' }).exactOptional(),
                    })
                    .meta({ description: 'IPv6 addressing' })
                    .exactOptional(),
                  vrf: z
                    .object({
                      name: z
                        .string()
                        .meta({ description: 'The name of the VRF this interface belongs to' })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'VRF settings. Included on networks with IOS XE 17.18 or higher',
                    })
                    .exactOptional(),
                  loopback: z
                    .object({})
                    .meta({ description: 'Loopback Interface settings' })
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
                  defaultGateway: z
                    .string()
                    .meta({ description: 'IPv4 default gateway' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return a layer 3 interface for a switch',
      operationId: 'getDeviceSwitchRoutingInterface',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  interfaceId: z.string().meta({ description: 'The ID' }).exactOptional(),
                  name: z.string().meta({ description: 'The name' }).exactOptional(),
                  mode: z
                    .enum(['loopback', 'oob_management', 'routed', 'vlan'])
                    .meta({ description: 'The mode' })
                    .exactOptional(),
                  subnet: z.string().meta({ description: 'IPv4 subnet' }).exactOptional(),
                  interfaceIp: z.string().meta({ description: 'IPv4 address' }).exactOptional(),
                  mtu: z.int().meta({ description: 'Interface MTU' }).exactOptional(),
                  serial: z.string().meta({ description: 'Device serial' }).exactOptional(),
                  switchPortId: z
                    .string()
                    .meta({ description: 'Switch Port ID when in Routed mode' })
                    .exactOptional(),
                  multicastRouting: z
                    .string()
                    .meta({ description: 'Multicast routing status' })
                    .exactOptional(),
                  vlanId: z.int().meta({ description: 'VLAN ID' }).exactOptional(),
                  uplinkV4: z
                    .boolean()
                    .meta({
                      description: 'When true, this interface is used as static IPv4 uplink',
                    })
                    .exactOptional(),
                  uplinkV6: z
                    .boolean()
                    .meta({
                      description: 'When true, this interface is used as static IPv6 uplink',
                    })
                    .exactOptional(),
                  ospfSettings: z
                    .object({
                      area: z.string().meta({ description: 'Area ID' }).exactOptional(),
                      cost: z.int().meta({ description: 'OSPF Cost' }).exactOptional(),
                      isPassiveEnabled: z
                        .boolean()
                        .meta({
                          description:
                            "Disable sending Hello packets on this interface's IPv4 area",
                        })
                        .exactOptional(),
                      networkType: z
                        .enum(['broadcast', 'point-to-point'])
                        .meta({ description: 'OSPF network type' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv4 OSPF Settings' })
                    .exactOptional(),
                  ospfV3: z
                    .object({
                      area: z.string().meta({ description: 'Area ID' }).exactOptional(),
                      cost: z.int().meta({ description: 'OSPF Cost' }).exactOptional(),
                      isPassiveEnabled: z
                        .boolean()
                        .meta({
                          description:
                            "Disable sending Hello packets on this interface's IPv6 area",
                        })
                        .exactOptional(),
                      networkType: z
                        .enum(['broadcast', 'point-to-point'])
                        .meta({ description: 'OSPFv3 network type' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv6 OSPF Settings' })
                    .exactOptional(),
                  ipv6: z
                    .object({
                      assignmentMode: z
                        .string()
                        .meta({ description: 'Assignment mode' })
                        .exactOptional(),
                      address: z.string().meta({ description: 'IPv6 address' }).exactOptional(),
                      prefix: z.string().meta({ description: 'IPv6 subnet' }).exactOptional(),
                      gateway: z.string().meta({ description: 'IPv6 gateway' }).exactOptional(),
                    })
                    .meta({ description: 'IPv6 addressing' })
                    .exactOptional(),
                  vrf: z
                    .object({
                      name: z
                        .string()
                        .meta({ description: 'The name of the VRF this interface belongs to' })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'VRF settings. Included on networks with IOS XE 17.18 or higher',
                    })
                    .exactOptional(),
                  loopback: z
                    .object({})
                    .meta({ description: 'Loopback Interface settings' })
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
                  defaultGateway: z
                    .string()
                    .meta({ description: 'IPv4 default gateway' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string(), interfaceId: z.string() })),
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
                z.object({
                  interfaceId: z.string().meta({ description: 'The ID' }).exactOptional(),
                  name: z.string().meta({ description: 'The name' }).exactOptional(),
                  mode: z
                    .enum(['loopback', 'oob_management', 'routed', 'vlan'])
                    .meta({ description: 'The mode' })
                    .exactOptional(),
                  subnet: z.string().meta({ description: 'IPv4 subnet' }).exactOptional(),
                  interfaceIp: z.string().meta({ description: 'IPv4 address' }).exactOptional(),
                  mtu: z.int().meta({ description: 'Interface MTU' }).exactOptional(),
                  serial: z.string().meta({ description: 'Device serial' }).exactOptional(),
                  switchPortId: z
                    .string()
                    .meta({ description: 'Switch Port ID when in Routed mode' })
                    .exactOptional(),
                  multicastRouting: z
                    .string()
                    .meta({ description: 'Multicast routing status' })
                    .exactOptional(),
                  vlanId: z.int().meta({ description: 'VLAN ID' }).exactOptional(),
                  uplinkV4: z
                    .boolean()
                    .meta({
                      description: 'When true, this interface is used as static IPv4 uplink',
                    })
                    .exactOptional(),
                  uplinkV6: z
                    .boolean()
                    .meta({
                      description: 'When true, this interface is used as static IPv6 uplink',
                    })
                    .exactOptional(),
                  ospfSettings: z
                    .object({
                      area: z.string().meta({ description: 'Area ID' }).exactOptional(),
                      cost: z.int().meta({ description: 'OSPF Cost' }).exactOptional(),
                      isPassiveEnabled: z
                        .boolean()
                        .meta({
                          description:
                            "Disable sending Hello packets on this interface's IPv4 area",
                        })
                        .exactOptional(),
                      networkType: z
                        .enum(['broadcast', 'point-to-point'])
                        .meta({ description: 'OSPF network type' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv4 OSPF Settings' })
                    .exactOptional(),
                  ospfV3: z
                    .object({
                      area: z.string().meta({ description: 'Area ID' }).exactOptional(),
                      cost: z.int().meta({ description: 'OSPF Cost' }).exactOptional(),
                      isPassiveEnabled: z
                        .boolean()
                        .meta({
                          description:
                            "Disable sending Hello packets on this interface's IPv6 area",
                        })
                        .exactOptional(),
                      networkType: z
                        .enum(['broadcast', 'point-to-point'])
                        .meta({ description: 'OSPFv3 network type' })
                        .exactOptional(),
                    })
                    .meta({ description: 'IPv6 OSPF Settings' })
                    .exactOptional(),
                  ipv6: z
                    .object({
                      assignmentMode: z
                        .string()
                        .meta({ description: 'Assignment mode' })
                        .exactOptional(),
                      address: z.string().meta({ description: 'IPv6 address' }).exactOptional(),
                      prefix: z.string().meta({ description: 'IPv6 subnet' }).exactOptional(),
                      gateway: z.string().meta({ description: 'IPv6 gateway' }).exactOptional(),
                    })
                    .meta({ description: 'IPv6 addressing' })
                    .exactOptional(),
                  vrf: z
                    .object({
                      name: z
                        .string()
                        .meta({ description: 'The name of the VRF this interface belongs to' })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'VRF settings. Included on networks with IOS XE 17.18 or higher',
                    })
                    .exactOptional(),
                  loopback: z
                    .object({})
                    .meta({ description: 'Loopback Interface settings' })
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
                  defaultGateway: z
                    .string()
                    .meta({ description: 'IPv4 default gateway' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string(), interfaceId: z.string() })),
    validator(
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
    describeRoute({
      description: 'Delete a layer 3 interface from the switch',
      operationId: 'deleteDeviceSwitchRoutingInterface',
      responses: { '204': { description: 'Successful operation' } },
      security: [{ oauth2: ['switch:config:write'] }],
      summary: 'Delete a layer 3 interface from the switch',
      tags: ['switch', 'configure', 'routing', 'interfaces'],
    }),
    validator('param', z.object({ serial: z.string(), interfaceId: z.string() })),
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
                z.object({
                  dhcpMode: z
                    .string()
                    .meta({
                      description:
                        "The DHCP mode options for the switch stack interface ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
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
                    .string()
                    .meta({
                      description:
                        "The DHCP lease time config for the dhcp server running on the switch stack interface ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
                    })
                    .exactOptional(),
                  dnsNameserversOption: z
                    .string()
                    .meta({
                      description:
                        "The DHCP name server option for the dhcp server running on the switch stack interface ('googlePublicDns', 'openDns' or 'custom')",
                    })
                    .exactOptional(),
                  dnsCustomNameservers: z
                    .array(z.string())
                    .meta({
                      description:
                        "The DHCP name server IPs when DHCP name server option is 'custom'",
                    })
                    .exactOptional(),
                  bootOptionsEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch stack interface',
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
                          })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({
                            description:
                              "The type of the DHCP option which should be one of ('text', 'ip', 'integer' or 'hex')",
                          })
                          .exactOptional(),
                        value: z
                          .string()
                          .meta({ description: 'The value of the DHCP option' })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch stack interface',
                    })
                    .exactOptional(),
                  reservedIpRanges: z
                    .array(
                      z.object({
                        start: z
                          .string()
                          .meta({ description: 'The starting IP address of the reserved IP range' })
                          .exactOptional(),
                        end: z
                          .string()
                          .meta({ description: 'The ending IP address of the reserved IP range' })
                          .exactOptional(),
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
                          .meta({
                            description: 'The name of the client which has fixed IP address',
                          })
                          .exactOptional(),
                        mac: z
                          .string()
                          .meta({
                            description: 'The MAC address of the client which has fixed IP address',
                          })
                          .exactOptional(),
                        ip: z
                          .string()
                          .meta({
                            description:
                              'The IP address of the client which has fixed IP address assigned to it',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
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
                }),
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
    validator('param', z.object({ serial: z.string(), interfaceId: z.string() })),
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
                z.object({
                  dhcpMode: z
                    .string()
                    .meta({
                      description:
                        "The DHCP mode options for the switch stack interface ('dhcpDisabled', 'dhcpRelay' or 'dhcpServer')",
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
                    .string()
                    .meta({
                      description:
                        "The DHCP lease time config for the dhcp server running on the switch stack interface ('30 minutes', '1 hour', '4 hours', '12 hours', '1 day' or '1 week')",
                    })
                    .exactOptional(),
                  dnsNameserversOption: z
                    .string()
                    .meta({
                      description:
                        "The DHCP name server option for the dhcp server running on the switch stack interface ('googlePublicDns', 'openDns' or 'custom')",
                    })
                    .exactOptional(),
                  dnsCustomNameservers: z
                    .array(z.string())
                    .meta({
                      description:
                        "The DHCP name server IPs when DHCP name server option is 'custom'",
                    })
                    .exactOptional(),
                  bootOptionsEnabled: z
                    .boolean()
                    .meta({
                      description:
                        'Enable DHCP boot options to provide PXE boot options configs for the dhcp server running on the switch stack interface',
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
                          })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({
                            description:
                              "The type of the DHCP option which should be one of ('text', 'ip', 'integer' or 'hex')",
                          })
                          .exactOptional(),
                        value: z
                          .string()
                          .meta({ description: 'The value of the DHCP option' })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'Array of DHCP options consisting of code, type and value for the DHCP server running on the switch stack interface',
                    })
                    .exactOptional(),
                  reservedIpRanges: z
                    .array(
                      z.object({
                        start: z
                          .string()
                          .meta({ description: 'The starting IP address of the reserved IP range' })
                          .exactOptional(),
                        end: z
                          .string()
                          .meta({ description: 'The ending IP address of the reserved IP range' })
                          .exactOptional(),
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
                          .meta({
                            description: 'The name of the client which has fixed IP address',
                          })
                          .exactOptional(),
                        mac: z
                          .string()
                          .meta({
                            description: 'The MAC address of the client which has fixed IP address',
                          })
                          .exactOptional(),
                        ip: z
                          .string()
                          .meta({
                            description:
                              'The IP address of the client which has fixed IP address assigned to it',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'Array of DHCP reserved IP assignments for the DHCP server running on the switch stack interface',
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
                }),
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
    validator('param', z.object({ serial: z.string(), interfaceId: z.string() })),
    validator(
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
    describeRoute({
      description: 'List layer 3 static routes for a switch',
      operationId: 'getDeviceSwitchRoutingStaticRoutes',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.array(
                  z.object({
                    staticRouteId: z
                      .string()
                      .meta({ description: 'The identifier of a layer 3 static route' }),
                    name: z
                      .string()
                      .meta({ description: 'The name or description of the layer 3 static route' })
                      .exactOptional(),
                    subnet: z
                      .string()
                      .meta({
                        description:
                          'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
                      }),
                    nextHopIp: z
                      .string()
                      .meta({
                        description:
                          'The IP address of the router to which traffic for this destination network should be sent',
                      }),
                    managementNextHop: z
                      .string()
                      .nullable()
                      .meta({
                        description: 'Optional fallback next-hop IP address for management traffic',
                      })
                      .exactOptional(),
                    vrf: z
                      .object({
                        name: z
                          .string()
                          .meta({ description: 'The name of the VRF this static route belongs to' })
                          .exactOptional(),
                        leakRouteToDefaultVrf: z
                          .boolean()
                          .meta({
                            description: 'Whether or not next-hop IP is reachable via default VRF',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'VRF settings of the static route. Requires IOS XE 17.18 or higher.',
                      })
                      .exactOptional(),
                    advertiseViaOspfEnabled: z
                      .boolean()
                      .meta({ description: 'Option to advertise static routes via OSPF' })
                      .exactOptional(),
                    preferOverOspfRoutesEnabled: z
                      .boolean()
                      .meta({ description: 'Option to prefer static routes over OSPF routes' })
                      .exactOptional(),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  staticRouteId: z
                    .string()
                    .meta({ description: 'The identifier of a layer 3 static route' }),
                  name: z
                    .string()
                    .meta({ description: 'The name or description of the layer 3 static route' })
                    .exactOptional(),
                  subnet: z
                    .string()
                    .meta({
                      description:
                        'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
                    }),
                  nextHopIp: z
                    .string()
                    .meta({
                      description:
                        'The IP address of the router to which traffic for this destination network should be sent',
                    }),
                  managementNextHop: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Optional fallback next-hop IP address for management traffic',
                    })
                    .exactOptional(),
                  vrf: z
                    .object({
                      name: z
                        .string()
                        .meta({ description: 'The name of the VRF this static route belongs to' })
                        .exactOptional(),
                      leakRouteToDefaultVrf: z
                        .boolean()
                        .meta({
                          description: 'Whether or not next-hop IP is reachable via default VRF',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'VRF settings of the static route. Requires IOS XE 17.18 or higher.',
                    })
                    .exactOptional(),
                  advertiseViaOspfEnabled: z
                    .boolean()
                    .meta({ description: 'Option to advertise static routes via OSPF' })
                    .exactOptional(),
                  preferOverOspfRoutesEnabled: z
                    .boolean()
                    .meta({ description: 'Option to prefer static routes over OSPF routes' })
                    .exactOptional(),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return a layer 3 static route for a switch',
      operationId: 'getDeviceSwitchRoutingStaticRoute',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  staticRouteId: z
                    .string()
                    .meta({ description: 'The identifier of a layer 3 static route' }),
                  name: z
                    .string()
                    .meta({ description: 'The name or description of the layer 3 static route' })
                    .exactOptional(),
                  subnet: z
                    .string()
                    .meta({
                      description:
                        'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
                    }),
                  nextHopIp: z
                    .string()
                    .meta({
                      description:
                        'The IP address of the router to which traffic for this destination network should be sent',
                    }),
                  managementNextHop: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Optional fallback next-hop IP address for management traffic',
                    })
                    .exactOptional(),
                  vrf: z
                    .object({
                      name: z
                        .string()
                        .meta({ description: 'The name of the VRF this static route belongs to' })
                        .exactOptional(),
                      leakRouteToDefaultVrf: z
                        .boolean()
                        .meta({
                          description: 'Whether or not next-hop IP is reachable via default VRF',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'VRF settings of the static route. Requires IOS XE 17.18 or higher.',
                    })
                    .exactOptional(),
                  advertiseViaOspfEnabled: z
                    .boolean()
                    .meta({ description: 'Option to advertise static routes via OSPF' })
                    .exactOptional(),
                  preferOverOspfRoutesEnabled: z
                    .boolean()
                    .meta({ description: 'Option to prefer static routes over OSPF routes' })
                    .exactOptional(),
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
    validator('param', z.object({ serial: z.string(), staticRouteId: z.string() })),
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
                z.object({
                  staticRouteId: z
                    .string()
                    .meta({ description: 'The identifier of a layer 3 static route' }),
                  name: z
                    .string()
                    .meta({ description: 'The name or description of the layer 3 static route' })
                    .exactOptional(),
                  subnet: z
                    .string()
                    .meta({
                      description:
                        'The IP address of the subnetwork specified in CIDR notation (ex. 1.2.3.0/24)',
                    }),
                  nextHopIp: z
                    .string()
                    .meta({
                      description:
                        'The IP address of the router to which traffic for this destination network should be sent',
                    }),
                  managementNextHop: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Optional fallback next-hop IP address for management traffic',
                    })
                    .exactOptional(),
                  vrf: z
                    .object({
                      name: z
                        .string()
                        .meta({ description: 'The name of the VRF this static route belongs to' })
                        .exactOptional(),
                      leakRouteToDefaultVrf: z
                        .boolean()
                        .meta({
                          description: 'Whether or not next-hop IP is reachable via default VRF',
                        })
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'VRF settings of the static route. Requires IOS XE 17.18 or higher.',
                    })
                    .exactOptional(),
                  advertiseViaOspfEnabled: z
                    .boolean()
                    .meta({ description: 'Option to advertise static routes via OSPF' })
                    .exactOptional(),
                  preferOverOspfRoutesEnabled: z
                    .boolean()
                    .meta({ description: 'Option to prefer static routes over OSPF routes' })
                    .exactOptional(),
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
    validator('param', z.object({ serial: z.string(), staticRouteId: z.string() })),
    validator(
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
    describeRoute({
      description: 'Delete a layer 3 static route for a switch',
      operationId: 'deleteDeviceSwitchRoutingStaticRoute',
      responses: { '204': { description: 'Successful operation' } },
      security: [{ oauth2: ['switch:config:write'] }],
      summary: 'Delete a layer 3 static route for a switch',
      tags: ['switch', 'configure', 'routing', 'staticRoutes'],
    }),
    validator('param', z.object({ serial: z.string(), staticRouteId: z.string() })),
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
                z.object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Enable or disable warm spare for a switch' })
                    .exactOptional(),
                  primarySerial: z
                    .string()
                    .meta({ description: 'Serial number of the primary switch' })
                    .exactOptional(),
                  spareSerial: z
                    .string()
                    .meta({ description: 'Serial number of the warm spare switch' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  enabled: z
                    .boolean()
                    .meta({ description: 'Enable or disable warm spare for a switch' })
                    .exactOptional(),
                  primarySerial: z
                    .string()
                    .meta({ description: 'Serial number of the primary switch' })
                    .exactOptional(),
                  spareSerial: z
                    .string()
                    .meta({ description: 'Serial number of the warm spare switch' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Update alternate management interface IPv6 address',
      operationId: 'updateDeviceWirelessAlternateManagementInterfaceIpv6',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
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
                            description:
                              'The type of address assignment. Either static or dynamic.',
                          })
                          .exactOptional(),
                        address: z
                          .string()
                          .meta({
                            description:
                              'The IP address configured for the alternate management interface',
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
                              'The IPv6 prefix of the interface. Required if IPv6 object is included.',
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
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return the bluetooth settings for a wireless device',
      operationId: 'getDeviceWirelessBluetoothSettings',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  uuid: z
                    .string()
                    .meta({
                      description:
                        "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
                    })
                    .exactOptional(),
                  major: z
                    .int()
                    .meta({
                      description:
                        "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
                    })
                    .exactOptional(),
                  minor: z
                    .int()
                    .meta({
                      description:
                        "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
                    })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  uuid: z
                    .string()
                    .meta({
                      description:
                        "Desired UUID of the beacon. If the value is set to null it will reset to Dashboard's\n          automatically generated value.",
                    })
                    .exactOptional(),
                  major: z
                    .int()
                    .meta({
                      description:
                        "Desired major value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
                    })
                    .exactOptional(),
                  minor: z
                    .int()
                    .meta({
                      description:
                        "Desired minor value of the beacon. If the value is set to null it will reset to\n          Dashboard's automatically generated value.",
                    })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Aggregated connectivity info for a given AP on this network',
      operationId: 'getDeviceWirelessConnectionStats',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  serial: z
                    .string()
                    .meta({ description: 'The serial number for the device' })
                    .exactOptional(),
                  connectionStats: z
                    .object({
                      assoc: z
                        .int()
                        .meta({ description: 'The number of failed association attempts' })
                        .exactOptional(),
                      auth: z
                        .int()
                        .meta({ description: 'The number of failed authentication attempts' })
                        .exactOptional(),
                      dhcp: z
                        .int()
                        .meta({ description: 'The number of failed DHCP attempts' })
                        .exactOptional(),
                      dns: z
                        .int()
                        .meta({ description: 'The number of failed DNS attempts' })
                        .exactOptional(),
                      success: z
                        .int()
                        .meta({ description: 'The number of successful connection attempts' })
                        .exactOptional(),
                    })
                    .meta({ description: 'The connection stats of the device' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return the ESL settings of a device',
      operationId: 'getDeviceWirelessElectronicShelfLabel',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  apEslId: z
                    .int()
                    .meta({ description: 'An identifier for the device used by the ESL system' })
                    .exactOptional(),
                  serial: z
                    .string()
                    .meta({ description: 'The serial number of the device' })
                    .exactOptional(),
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
                  networkId: z
                    .string()
                    .meta({ description: "The identifier for the device's network" })
                    .exactOptional(),
                  hostname: z
                    .string()
                    .meta({ description: 'Hostname of the ESL management service' })
                    .exactOptional(),
                  provider: z
                    .string()
                    .meta({ description: 'The service providing ESL functionality' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  apEslId: z
                    .int()
                    .meta({ description: 'An identifier for the device used by the ESL system' })
                    .exactOptional(),
                  serial: z
                    .string()
                    .meta({ description: 'The serial number of the device' })
                    .exactOptional(),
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
                  networkId: z
                    .string()
                    .meta({ description: "The identifier for the device's network" })
                    .exactOptional(),
                  hostname: z
                    .string()
                    .meta({ description: 'Hostname of the ESL management service' })
                    .exactOptional(),
                  provider: z
                    .string()
                    .meta({ description: 'The service providing ESL functionality' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Aggregated latency info for a given AP on this network',
      operationId: 'getDeviceWirelessLatencyStats',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  serial: z
                    .string()
                    .meta({ description: 'The serial number for the device' })
                    .exactOptional(),
                  latencyStats: z
                    .object({
                      backgroundTraffic: z
                        .object({
                          rawDistribution: z
                            .any()
                            .meta({
                              description:
                                'Raw distribution of latency buckets in milliseconds to sample counts',
                            })
                            .exactOptional(),
                          avg: z
                            .float32()
                            .meta({ description: 'Average latency in milliseconds' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Background traffic latency stats' })
                        .exactOptional(),
                      bestEffortTraffic: z
                        .object({
                          rawDistribution: z
                            .any()
                            .meta({
                              description:
                                'Raw distribution of latency buckets in milliseconds to sample counts',
                            })
                            .exactOptional(),
                          avg: z
                            .float32()
                            .meta({ description: 'Average latency in milliseconds' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Best effort traffic latency stats' })
                        .exactOptional(),
                      videoTraffic: z
                        .object({
                          rawDistribution: z
                            .any()
                            .meta({
                              description:
                                'Raw distribution of latency buckets in milliseconds to sample counts',
                            })
                            .exactOptional(),
                          avg: z
                            .float32()
                            .meta({ description: 'Average latency in milliseconds' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Video traffic latency stats' })
                        .exactOptional(),
                      voiceTraffic: z
                        .object({
                          rawDistribution: z
                            .any()
                            .meta({
                              description:
                                'Raw distribution of latency buckets in milliseconds to sample counts',
                            })
                            .exactOptional(),
                          avg: z
                            .float32()
                            .meta({ description: 'Average latency in milliseconds' })
                            .exactOptional(),
                        })
                        .meta({ description: 'Voice traffic latency stats' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Latency stats for the device' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return the radio overrides of a device',
      operationId: 'getDeviceWirelessRadioOverrides',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  serial: z.string().meta({ description: 'The device serial' }).exactOptional(),
                  network: z
                    .object({
                      id: z
                        .string()
                        .meta({ description: 'The network identifier' })
                        .exactOptional(),
                    })
                    .meta({ description: "The device's network" })
                    .exactOptional(),
                  rfProfile: z
                    .object({
                      id: z.string().meta({ description: 'RF Profile ID' }).exactOptional(),
                    })
                    .meta({ description: "The device's RF profile" })
                    .exactOptional(),
                  radios: z
                    .array(
                      z.object({
                        enabled: z.boolean().meta({ description: 'Radio enabled' }).exactOptional(),
                        index: z
                          .string()
                          .meta({ description: 'Radio identifier for the device' })
                          .exactOptional(),
                        band: z
                          .enum(['2.4', '5', '6'])
                          .meta({ description: "Radio band: one of '2.4', '5' or '6'" })
                          .exactOptional(),
                        channel: z
                          .int()
                          .meta({
                            description: 'Radio channel: Valid channels depend on the radio band.',
                          })
                          .exactOptional(),
                        channelWidth: z
                          .int()
                          .meta({
                            description:
                              'Radio channel width: Valid widths depend on the radio band.',
                          })
                          .exactOptional(),
                        targetPower: z
                          .int()
                          .meta({
                            description:
                              'Radio target power: Valid target power depends on the radio band.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Individual radios on the device' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  serial: z.string().meta({ description: 'The device serial' }).exactOptional(),
                  network: z
                    .object({
                      id: z
                        .string()
                        .meta({ description: 'The network identifier' })
                        .exactOptional(),
                    })
                    .meta({ description: "The device's network" })
                    .exactOptional(),
                  rfProfile: z
                    .object({
                      id: z.string().meta({ description: 'RF Profile ID' }).exactOptional(),
                    })
                    .meta({ description: "The device's RF profile" })
                    .exactOptional(),
                  radios: z
                    .array(
                      z.object({
                        enabled: z.boolean().meta({ description: 'Radio enabled' }).exactOptional(),
                        index: z
                          .string()
                          .meta({ description: 'Radio identifier for the device' })
                          .exactOptional(),
                        band: z
                          .enum(['2.4', '5', '6'])
                          .meta({ description: "Radio band: one of '2.4', '5' or '6'" })
                          .exactOptional(),
                        channel: z
                          .int()
                          .meta({
                            description: 'Radio channel: Valid channels depend on the radio band.',
                          })
                          .exactOptional(),
                        channelWidth: z
                          .int()
                          .meta({
                            description:
                              'Radio channel width: Valid widths depend on the radio band.',
                          })
                          .exactOptional(),
                        targetPower: z
                          .int()
                          .meta({
                            description:
                              'Radio target power: Valid target power depends on the radio band.',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Individual radios on the device' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
                z.object({
                  serial: z.string().meta({ description: 'The device serial' }).exactOptional(),
                  rfProfileId: z.string().meta({ description: 'RF Profile ID' }).exactOptional(),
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
                        .meta({ description: 'Manual channel for 2.4 GHz' })
                        .exactOptional(),
                      targetPower: z
                        .int()
                        .meta({ description: 'Manual target power for 2.4 GHz' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Manual radio settings for 2.4 GHz' })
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
                        .meta({ description: 'Manual channel for 5 GHz' })
                        .exactOptional(),
                      channelWidth: z
                        .union([
                          z.literal(0),
                          z.literal(20),
                          z.literal(40),
                          z.literal(80),
                          z.literal(160),
                        ])
                        .meta({ description: 'Manual channel width for 5 GHz' })
                        .exactOptional(),
                      targetPower: z
                        .int()
                        .meta({ description: 'Manual target power for 5 GHz' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Manual radio settings for 5 GHz' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  serial: z.string().meta({ description: 'The device serial' }).exactOptional(),
                  rfProfileId: z.string().meta({ description: 'RF Profile ID' }).exactOptional(),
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
                        .meta({ description: 'Manual channel for 2.4 GHz' })
                        .exactOptional(),
                      targetPower: z
                        .int()
                        .meta({ description: 'Manual target power for 2.4 GHz' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Manual radio settings for 2.4 GHz' })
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
                        .meta({ description: 'Manual channel for 5 GHz' })
                        .exactOptional(),
                      channelWidth: z
                        .union([
                          z.literal(0),
                          z.literal(20),
                          z.literal(40),
                          z.literal(80),
                          z.literal(160),
                        ])
                        .meta({ description: 'Manual channel width for 5 GHz' })
                        .exactOptional(),
                      targetPower: z
                        .int()
                        .meta({ description: 'Manual target power for 5 GHz' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Manual radio settings for 5 GHz' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
    validator(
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
    describeRoute({
      description: 'Return the SSID statuses of an access point',
      operationId: 'getDeviceWirelessStatus',
      responses: {
        '200': {
          description: 'Successful operation',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  basicServiceSets: z
                    .array(
                      z.object({
                        ssidName: z
                          .string()
                          .meta({ description: 'Name of wireless network' })
                          .exactOptional(),
                        ssidNumber: z
                          .int()
                          .meta({ description: 'Unique identifier of wireless network' })
                          .exactOptional(),
                        enabled: z
                          .boolean()
                          .meta({ description: 'Status of wireless network' })
                          .exactOptional(),
                        band: z
                          .string()
                          .meta({ description: 'Frequency range used by wireless network' })
                          .exactOptional(),
                        bssid: z
                          .string()
                          .meta({ description: 'Unique identifier of wireless access point' })
                          .exactOptional(),
                        channel: z
                          .int()
                          .meta({ description: 'Frequency channel used by wireless network' })
                          .exactOptional(),
                        channelWidth: z
                          .string()
                          .meta({
                            description: 'Width of frequency channel used by wireless network',
                          })
                          .exactOptional(),
                        power: z
                          .string()
                          .meta({ description: 'Strength of wireless signal' })
                          .exactOptional(),
                        visible: z
                          .boolean()
                          .meta({ description: 'Whether the SSID is advertised or hidden' })
                          .exactOptional(),
                        broadcasting: z
                          .boolean()
                          .meta({
                            description:
                              'Whether the SSID is broadcasting based on an availability schedule',
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'SSID status list' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  enrollmentId: z
                    .string()
                    .meta({ description: 'Id to check the status of your enrollment' })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({ description: 'Url to check the status of your enrollment' })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Enrollment parameters' })
                    .exactOptional(),
                  status: z
                    .string()
                    .meta({ description: 'Status of the enrollment' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string() })),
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
                z.object({
                  enrollmentId: z
                    .string()
                    .meta({ description: 'Id to check the status of your enrollment' })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({ description: 'Url to check the status of your enrollment' })
                    .exactOptional(),
                  request: z
                    .object({
                      serial: z
                        .string()
                        .meta({ description: 'Device serial number' })
                        .exactOptional(),
                    })
                    .meta({ description: 'Enrollment parameters' })
                    .exactOptional(),
                  status: z
                    .string()
                    .meta({ description: 'Status of the enrollment' })
                    .exactOptional(),
                  enrollmentStartedAt: z
                    .string()
                    .meta({ description: 'Enrollment started at' })
                    .exactOptional(),
                  doorLocks: z
                    .array(
                      z.object({
                        doorLockId: z
                          .string()
                          .meta({ description: 'The Door Lock ID' })
                          .exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'The Door lock name' })
                          .exactOptional(),
                        shortId: z
                          .string()
                          .meta({ description: 'The Door lock short ID' })
                          .exactOptional(),
                        lqi: z
                          .string()
                          .meta({ description: 'The Door lock L quality index' })
                          .exactOptional(),
                        rssi: z
                          .string()
                          .meta({ description: 'The Door lock received signal strength indicator' })
                          .exactOptional(),
                        status: z
                          .enum(['offline', 'online'])
                          .meta({ description: 'The Door lock status, either online or offline.' })
                          .exactOptional(),
                        eui64: z
                          .string()
                          .meta({ description: 'The Door lock unique identifier per network' })
                          .exactOptional(),
                        enrolledAt: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Date time the door lock was enrolled' })
                          .exactOptional(),
                        lastSeenAt: z.iso
                          .datetime({ offset: true })
                          .meta({ description: 'Date time the door lock last send any messages' })
                          .exactOptional(),
                        network: z
                          .object({
                            id: z.string().meta({ description: 'Network ID' }).exactOptional(),
                            name: z.string().meta({ description: 'Network name' }).exactOptional(),
                          })
                          .meta({ description: 'Network this door lock is connected to' })
                          .exactOptional(),
                        gateway: z
                          .object({
                            name: z
                              .string()
                              .meta({ description: 'MR Device Name' })
                              .exactOptional(),
                            serial: z
                              .string()
                              .meta({ description: 'Gateway serial' })
                              .exactOptional(),
                          })
                          .meta({ description: 'Gateway this door lock is connected to' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Door locks' })
                    .exactOptional(),
                }),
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
    validator('param', z.object({ serial: z.string(), enrollmentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
