import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const networkHandler = new Hono()
  .get(
    '/network/devices',
    describeRoute({
      summary: 'Get info about the devices in your local network as seen by your Pi-hole',
      tags: ['Network information'],
      operationId: 'get_network',
      description:
        'This API hook returns infos about the devices in your local network as seen by your Pi-hole. By default, this number of shown devices is limited to 10. Devices are ordered by when your Pi-hole has received the last query from this device (most recent first)\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.object({
                    devices: z
                      .array(
                        z.object({
                          id: z
                            .int()
                            .meta({ description: 'Device network table ID', examples: [1] })
                            .exactOptional(),
                          hwaddr: z
                            .string()
                            .meta({
                              description: 'MAC address of this device',
                              examples: ['00:11:22:33:44:55'],
                            })
                            .exactOptional(),
                          interface: z
                            .string()
                            .meta({
                              description: 'Interface this device is connected to',
                              examples: ['enp2s0'],
                            })
                            .exactOptional(),
                          firstSeen: z
                            .int()
                            .meta({
                              description:
                                'Unix timestamp when this device was first seen by your Pi-hole',
                              examples: [1664623620],
                            })
                            .exactOptional(),
                          lastQuery: z
                            .int()
                            .meta({
                              description:
                                'Unix timestamp when your Pi-hole received the last query from this device',
                              examples: [1664688620],
                            })
                            .exactOptional(),
                          numQueries: z
                            .int()
                            .meta({
                              description:
                                'Total number of queries your Pi-hole has received from this device',
                              examples: [585462],
                            })
                            .exactOptional(),
                          macVendor: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                "Vendor name associated with the device's MAC address (if available)",
                              examples: ['Digital Data Communications Asia Co.,Ltd'],
                            })
                            .exactOptional(),
                          ips: z
                            .array(
                              z.object({
                                ip: z
                                  .string()
                                  .meta({
                                    description: 'Associated IP address (can be IPv4 or IPv6)',
                                    examples: ['192.168.1.51'],
                                  })
                                  .exactOptional(),
                                name: z
                                  .string()
                                  .nullable()
                                  .meta({
                                    description: 'Associated hostname (can be null)',
                                    examples: ['ubuntu-server'],
                                  })
                                  .exactOptional(),
                                lastSeen: z
                                  .int()
                                  .meta({
                                    description:
                                      'Unix timestamp when your Pi-hole has seen this address the last time',
                                    examples: [1664688620],
                                  })
                                  .exactOptional(),
                                nameUpdated: z
                                  .int()
                                  .meta({
                                    description:
                                      'Unix timestamp when device updated its hostname the last time',
                                    examples: [1664688620],
                                  })
                                  .exactOptional(),
                              }),
                            )
                            .exactOptional(),
                        }),
                      )
                      .meta({ description: 'Array of devices' })
                      .exactOptional(),
                  }),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        max_devices: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        max_addresses: z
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
  .delete(
    '/network/devices/:device_id',
    describeRoute({
      summary: 'Delete a device from the network table',
      tags: ['Network information'],
      operationId: 'delete_device',
      description:
        'This API hook deletes a device from the network table. This will also remove all associated IP addresses and hostnames.\n',
      responses: {
        '204': { description: 'No Content (deleted)' },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Not found',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1auth/delete/responses/404/content/application~1json/schema',
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        device_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network/gateway',
    describeRoute({
      summary: 'Get info about the gateway of your Pi-hole',
      tags: ['Network information'],
      operationId: 'get_gateway',
      description:
        'This API hook returns infos about the gateway of your Pi-hole.\n\nIf the optional parameter `detailed` is set to `true`, the response will include detailed information about the individual interfaces and routes. Note that the available information is dependent on the interface type and state.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.object({
                    gateway: z
                      .array(
                        z.object({
                          family: z
                            .string()
                            .meta({ description: 'Address family' })
                            .exactOptional(),
                          interface: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'Interface name (`null` for a multipath default route without a single outgoing interface)',
                            })
                            .exactOptional(),
                          address: z
                            .string()
                            .nullable()
                            .meta({
                              description:
                                'Gateway address (`null` if the default route has no gateway address, e.g. a route via a point-to-point interface)',
                            })
                            .exactOptional(),
                          local: z
                            .array(z.string())
                            .meta({ description: 'Local interface addresses' })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        examples: [
                          [
                            {
                              family: 'inet',
                              interface: 'eth0',
                              address: '192.168.0.1',
                              local: ['192.168.0.22'],
                            },
                            {
                              family: 'inet6',
                              interface: 'eth0',
                              address: 'fe80::3587:2fff:f11a:1',
                              local: ['fe80::3587:2fff:f11a:4321'],
                            },
                          ],
                        ],
                      })
                      .exactOptional(),
                  }),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network/routes',
    describeRoute({
      summary: 'Get info about the routes of your Pi-hole',
      tags: ['Network information'],
      operationId: 'get_routes',
      description:
        'This API hook returns infos about the networking routes of your Pi-hole. Note that not all described fields are applicable to any routing type. Users must not rely on the presence of any field without checking the route type first.\n\nIf the optional parameter `detailed` is set to `true`, the response will include more detailed information about the individual routes where the available information is dependent on the route type and state.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.object({
                    routes: z
                      .array(
                        z.object({
                          gateway: z
                            .string()
                            .meta({ description: 'Gateway address' })
                            .exactOptional(),
                          family: z
                            .enum(['inet', 'inet6', 'link', 'mpls', 'bridge', '???'])
                            .meta({ description: 'Address family' })
                            .exactOptional(),
                          table: z
                            .int()
                            .meta({
                              description:
                                'Routing table ID (0 = unspecified, 253 = default, 254 = local, 255 = local, other = user-defined)',
                            })
                            .exactOptional(),
                          protocol: z
                            .string()
                            .meta({ description: 'Routing protocol' })
                            .exactOptional(),
                          scope: z.string().meta({ description: 'Routing scope' }).exactOptional(),
                          type: z.string().meta({ description: 'Routing type' }).exactOptional(),
                          flags: z
                            .array(z.string())
                            .meta({ description: 'Array of route flags' })
                            .exactOptional(),
                          oif: z
                            .string()
                            .meta({ description: 'Outgoing interface' })
                            .exactOptional(),
                          iif: z
                            .string()
                            .meta({ description: 'Incoming interface' })
                            .exactOptional(),
                          dst: z
                            .string()
                            .meta({
                              description:
                                'Destination address (or "default" for the default route)',
                            })
                            .exactOptional(),
                          src: z.string().meta({ description: 'Source address' }).exactOptional(),
                          prefsrc: z
                            .string()
                            .meta({ description: 'Preferred source address' })
                            .exactOptional(),
                          priority: z.int().meta({ description: 'Route priority' }).exactOptional(),
                          pref: z.int().meta({ description: 'Route preference' }).exactOptional(),
                        }),
                      )
                      .meta({
                        description: 'Array of routes',
                        examples: [
                          [
                            {
                              family: 'inet',
                              table: 254,
                              protocol: 'static',
                              scope: 'universe',
                              type: 'unicast',
                              flags: [],
                              gateway: '192.168.0.1',
                              oif: 'eth0',
                            },
                            {
                              family: 'inet',
                              table: 254,
                              protocol: 'boot',
                              scope: 'link',
                              type: 'unicast',
                              flags: [],
                              dst: '10.1.0.0',
                              oif: 'wg0',
                            },
                            {
                              family: 'inet',
                              table: 255,
                              protocol: 'kernel',
                              scope: 'host',
                              type: 'local',
                              flags: [],
                              dst: '127.0.0.1',
                              prefsrc: '127.0.0.1',
                              oif: 'lo',
                            },
                            {
                              family: 'inet6',
                              table: 255,
                              protocol: 'kernel',
                              scope: 'universe',
                              type: 'local',
                              flags: [],
                              dst: '::1',
                              priority: 0,
                              oif: 'eth0',
                            },
                            {
                              family: 'inet6',
                              table: 254,
                              protocol: 'static',
                              scope: 'universe',
                              type: 'unicast',
                              flags: [],
                              gateway: 'fe80::3587:2fff:f11a:4321',
                              oif: 'eth0',
                            },
                            {
                              family: 'inet6',
                              table: 255,
                              protocol: 'kernel',
                              scope: 'universe',
                              type: 'multicast',
                              flags: [],
                              dst: 'fd00:4711::',
                              priority: 5,
                              oif: 'wg0',
                            },
                          ],
                        ],
                      })
                      .exactOptional(),
                  }),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', z.object({ detailed: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network/interfaces',
    describeRoute({
      summary: 'Get info about the interfaces of your Pi-hole',
      tags: ['Network information'],
      operationId: 'get_interfaces',
      description:
        'This API hook returns infos about the networking interfaces of your Pi-hole. Note that not all described fields are applicable to any routing type. Users must not rely on the presence of any field without checking the route type first.\n\nIf the optional parameter `detailed` is set to `true`, the response will include more detailed information about the individual interfaces where the available information is dependent on the interface type and state.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.object({
                    interfaces: z
                      .array(
                        z.object({
                          name: z.string().meta({ description: 'Interface name' }).exactOptional(),
                          speed: z
                            .int()
                            .nullable()
                            .meta({
                              description:
                                'Speed of the interface in Mbit/s (`null` if not applicable)',
                            })
                            .exactOptional(),
                          carrier: z
                            .boolean()
                            .meta({ description: 'Whether the interface is connected' })
                            .exactOptional(),
                          type: z
                            .string()
                            .meta({ description: 'Type of the interface' })
                            .exactOptional(),
                          flags: z
                            .array(z.string())
                            .meta({ description: 'Array of address flags' })
                            .exactOptional(),
                          state: z
                            .string()
                            .meta({ description: 'State of the interface' })
                            .exactOptional(),
                          proto_down: z
                            .boolean()
                            .meta({ description: 'Whether the interface is administratively down' })
                            .exactOptional(),
                          address: z
                            .string()
                            .meta({ description: 'Interface hardware address' })
                            .exactOptional(),
                          broadcast: z
                            .string()
                            .meta({ description: 'Interface broadcast address' })
                            .exactOptional(),
                          perm_address: z
                            .string()
                            .meta({ description: 'Interface permanent hardware address' })
                            .exactOptional(),
                          stats: z
                            .object({
                              rx_bytes: z
                                .object({
                                  value: z
                                    .number()
                                    .meta({ description: 'Number of received bytes' })
                                    .exactOptional(),
                                  unit: z
                                    .string()
                                    .meta({ description: 'Unit of the received bytes' })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Interface received bytes' })
                                .exactOptional(),
                              tx_bytes: z
                                .object({
                                  value: z
                                    .number()
                                    .meta({ description: 'Number of transmitted bytes' })
                                    .exactOptional(),
                                  unit: z
                                    .string()
                                    .meta({ description: 'Unit of the transmitted bytes' })
                                    .exactOptional(),
                                })
                                .meta({ description: 'Interface transmitted bytes' })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          addresses: z
                            .array(
                              z.object({
                                address: z
                                  .string()
                                  .meta({ description: 'Interface address' })
                                  .exactOptional(),
                                address_type: z
                                  .string()
                                  .meta({ description: 'Type of the interface address' })
                                  .exactOptional(),
                                broadcast: z
                                  .string()
                                  .meta({ description: 'Interface broadcast address' })
                                  .exactOptional(),
                                broadcast_type: z
                                  .string()
                                  .meta({ description: 'Type of the broadcast address' })
                                  .exactOptional(),
                                local: z
                                  .string()
                                  .meta({ description: 'Local address' })
                                  .exactOptional(),
                                local_type: z
                                  .string()
                                  .meta({ description: 'Type of the local address' })
                                  .exactOptional(),
                                label: z
                                  .string()
                                  .meta({ description: 'Interface label' })
                                  .exactOptional(),
                                family: z
                                  .enum(['inet', 'inet6', 'link', 'mpls', 'bridge', '???'])
                                  .meta({ description: 'Address family' })
                                  .exactOptional(),
                                flags: z
                                  .array(z.string())
                                  .meta({ description: 'Array of address flags' })
                                  .exactOptional(),
                                prefixlen: z
                                  .int()
                                  .meta({ description: 'Prefix length of the interface address' })
                                  .exactOptional(),
                                scope: z
                                  .string()
                                  .meta({ description: 'Address scope' })
                                  .exactOptional(),
                                prefered: z
                                  .int()
                                  .meta({
                                    description:
                                      'Preferred lifetime of the address (`4294967295` = forever)',
                                  })
                                  .exactOptional(),
                                valid: z
                                  .int()
                                  .meta({
                                    description:
                                      'Valid lifetime of the address (`4294967295` = forever)',
                                  })
                                  .exactOptional(),
                                cstamp: z
                                  .number()
                                  .meta({ description: 'Creation timestamp of the address' })
                                  .exactOptional(),
                                tstamp: z
                                  .number()
                                  .meta({ description: 'Updated timestamp of the address' })
                                  .exactOptional(),
                              }),
                            )
                            .nullable()
                            .meta({ description: 'Array of associated IPv addresses' })
                            .exactOptional(),
                        }),
                      )
                      .meta({
                        description: 'Interface information',
                        examples: [
                          [
                            {
                              name: 'lo',
                              speed: null,
                              type: 'loopback',
                              flags: ['up', 'loopback', 'running', 'lower_up'],
                              state: 'unknown',
                              carrier: true,
                              address: '00:00:00:00:00:00',
                              broadcast: '00:00:00:00:00:00',
                              stats: {
                                rx_bytes: { value: 81.6571641, unit: 'MB' },
                                tx_bytes: { value: 648.818, unit: 'MB' },
                              },
                              addresses: [
                                {
                                  address: '127.0.0.1',
                                  address_type: 'loopback',
                                  local: '127.0.0.1',
                                  local_type: 'loopback',
                                  family: 'inet',
                                  scope: 'host',
                                  flags: ['permanent'],
                                  prefixlen: 8,
                                  label: 'lo',
                                  prefered: 4294967295,
                                  valid: 4294967295,
                                  cstamp: 1720989931,
                                  tstamp: 1720989931,
                                },
                                {
                                  address: '::1',
                                  address_type: 'loopback',
                                  local: '::1',
                                  local_type: 'loopback',
                                  family: 'inet6',
                                  scope: 'host',
                                  flags: ['permanent'],
                                  prefixlen: 128,
                                  label: 'lo',
                                  prefered: 4294967295,
                                  valid: 4294967295,
                                  cstamp: 1720989931.1,
                                  tstamp: 1720989931.1,
                                },
                              ],
                            },
                            {
                              name: 'eth0',
                              speed: 1000,
                              type: 'ether',
                              flags: ['up', 'broadcast', 'running', 'multicast', 'lower_up'],
                              state: 'up',
                              carrier: true,
                              address: '00:11:22:33:44:55',
                              broadcast: 'ff:ff:ff:ff:ff:ff',
                              perm_address: '00:11:22:33:44:55',
                              stats: {
                                rx_bytes: { value: 15.5585, unit: 'GB' },
                                tx_bytes: { value: 1.55858, unit: 'GB' },
                              },
                              addresses: [
                                {
                                  address: '192.168.0.123',
                                  address_type: 'private',
                                  local: '192.168.0.123',
                                  local_type: 'private',
                                  family: 'inet',
                                  scope: 'universe',
                                  flags: ['permanent'],
                                  prefixlen: 24,
                                  label: 'eth0',
                                  prefered: 4294967295,
                                  valid: 4294967295,
                                  cstamp: 1720989931.1,
                                  tstamp: 1720989931.1,
                                },
                                {
                                  address: '2001:db8::1234:5678:9abc:def0',
                                  address_type: 'global (GUA)',
                                  family: 'inet6',
                                  scope: 'universe',
                                  flags: [],
                                  prefixlen: 64,
                                  label: 'eth0',
                                  prefered: 3461,
                                  valid: 7061,
                                  cstamp: 2789057.25,
                                  tstamp: 2789057.25,
                                },
                                {
                                  address: 'fd29:db8::1234:5678:9abc:def0',
                                  address_type: 'site-local (ULA)',
                                  family: 'inet6',
                                  scope: 'universe',
                                  flags: [],
                                  prefixlen: 64,
                                  label: 'eth0',
                                  prefered: 3461,
                                  valid: 7061,
                                  cstamp: 1720989931.1,
                                  tstamp: 1720989931.1,
                                },
                                {
                                  address: 'fe80::1234:5678:9abc:def0',
                                  address_type: 'link-local (LL)',
                                  family: 'inet6',
                                  scope: 'link',
                                  flags: ['permanent'],
                                  prefixlen: 64,
                                  label: 'eth0',
                                  prefered: 4294967295,
                                  valid: 4294967295,
                                  cstamp: 1720989931.1,
                                  tstamp: 1720989931.1,
                                },
                              ],
                            },
                            {
                              name: 'wg0',
                              speed: null,
                              type: 'none',
                              flags: ['up', 'pointopoint', 'running', 'noarp', 'lower_up'],
                              state: 'unknown',
                              carrier: true,
                              stats: {
                                rx_bytes: { value: 458.44598, unit: 'MB' },
                                tx_bytes: { value: 5.5895, unit: 'MB' },
                              },
                              addresses: [
                                {
                                  address: '10.1.0.1',
                                  address_type: 'private',
                                  local: '10.1.0.1',
                                  local_type: 'private',
                                  family: 'inet',
                                  scope: 'universe',
                                  flags: ['permanent'],
                                  prefixlen: 24,
                                  label: 'wg0',
                                  prefered: 4294967295,
                                  valid: 4294967295,
                                  cstamp: 1720989931.1,
                                  tstamp: 1720989931.1,
                                },
                                {
                                  address: 'fd00:4711::1',
                                  address_type: 'site-local (ULA)',
                                  family: 'inet6',
                                  scope: 'global',
                                  flags: ['permanent'],
                                  prefixlen: 64,
                                  label: 'wg0',
                                  prefered: 4294967295,
                                  valid: 4294967295,
                                  cstamp: 1720989931.1,
                                  tstamp: 1720989931.1,
                                },
                              ],
                            },
                          ],
                        ],
                      })
                      .exactOptional(),
                  }),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                z.intersection(
                  z.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
