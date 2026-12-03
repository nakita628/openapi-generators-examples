import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.intersect([
                  v.partial(
                    v.object({
                      devices: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              id: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Device network table ID'),
                                v.metadata({ examples: [1] }),
                              ),
                              hwaddr: v.pipe(
                                v.string(),
                                v.description('MAC address of this device'),
                                v.metadata({ examples: ['00:11:22:33:44:55'] }),
                              ),
                              interface: v.pipe(
                                v.string(),
                                v.description('Interface this device is connected to'),
                                v.metadata({ examples: ['enp2s0'] }),
                              ),
                              firstSeen: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Unix timestamp when this device was first seen by your Pi-hole',
                                ),
                                v.metadata({ examples: [1664623620] }),
                              ),
                              lastQuery: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Unix timestamp when your Pi-hole received the last query from this device',
                                ),
                                v.metadata({ examples: [1664688620] }),
                              ),
                              numQueries: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Total number of queries your Pi-hole has received from this device',
                                ),
                                v.metadata({ examples: [585462] }),
                              ),
                              macVendor: v.pipe(
                                v.nullable(v.string()),
                                v.description(
                                  "Vendor name associated with the device's MAC address (if available)",
                                ),
                                v.metadata({
                                  examples: ['Digital Data Communications Asia Co.,Ltd'],
                                }),
                              ),
                              ips: v.array(
                                v.partial(
                                  v.object({
                                    ip: v.pipe(
                                      v.string(),
                                      v.description('Associated IP address (can be IPv4 or IPv6)'),
                                      v.metadata({ examples: ['192.168.1.51'] }),
                                    ),
                                    name: v.pipe(
                                      v.nullable(v.string()),
                                      v.description('Associated hostname (can be null)'),
                                      v.metadata({ examples: ['ubuntu-server'] }),
                                    ),
                                    lastSeen: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Unix timestamp when your Pi-hole has seen this address the last time',
                                      ),
                                      v.metadata({ examples: [1664688620] }),
                                    ),
                                    nameUpdated: v.pipe(
                                      v.pipe(v.number(), v.integer()),
                                      v.description(
                                        'Unix timestamp when device updated its hostname the last time',
                                      ),
                                      v.metadata({ examples: [1664688620] }),
                                    ),
                                  }),
                                ),
                              ),
                            }),
                          ),
                        ),
                        v.description('Array of devices'),
                      ),
                    }),
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          max_devices: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          max_addresses: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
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
                v.intersect([
                  v.lazy(() => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
      v.object({
        device_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
                v.intersect([
                  v.partial(
                    v.object({
                      gateway: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              family: v.pipe(v.string(), v.description('Address family')),
                              interface: v.pipe(
                                v.nullable(v.string()),
                                v.description(
                                  'Interface name (`null` for a multipath default route without a single outgoing interface)',
                                ),
                              ),
                              address: v.pipe(
                                v.nullable(v.string()),
                                v.description(
                                  'Gateway address (`null` if the default route has no gateway address, e.g. a route via a point-to-point interface)',
                                ),
                              ),
                              local: v.pipe(
                                v.array(v.string()),
                                v.description('Local interface addresses'),
                              ),
                            }),
                          ),
                        ),
                        v.metadata({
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
                        }),
                      ),
                    }),
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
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
                v.intersect([
                  v.partial(
                    v.object({
                      routes: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              gateway: v.pipe(v.string(), v.description('Gateway address')),
                              family: v.pipe(
                                v.picklist(['inet', 'inet6', 'link', 'mpls', 'bridge', '???']),
                                v.description('Address family'),
                              ),
                              table: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Routing table ID (0 = unspecified, 253 = default, 254 = local, 255 = local, other = user-defined)',
                                ),
                              ),
                              protocol: v.pipe(v.string(), v.description('Routing protocol')),
                              scope: v.pipe(v.string(), v.description('Routing scope')),
                              type: v.pipe(v.string(), v.description('Routing type')),
                              flags: v.pipe(
                                v.array(v.string()),
                                v.description('Array of route flags'),
                              ),
                              oif: v.pipe(v.string(), v.description('Outgoing interface')),
                              iif: v.pipe(v.string(), v.description('Incoming interface')),
                              dst: v.pipe(
                                v.string(),
                                v.description(
                                  'Destination address (or "default" for the default route)',
                                ),
                              ),
                              src: v.pipe(v.string(), v.description('Source address')),
                              prefsrc: v.pipe(
                                v.string(),
                                v.description('Preferred source address'),
                              ),
                              priority: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Route priority'),
                              ),
                              pref: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Route preference'),
                              ),
                            }),
                          ),
                        ),
                        v.description('Array of routes'),
                        v.metadata({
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
                        }),
                      ),
                    }),
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          detailed: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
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
                v.intersect([
                  v.partial(
                    v.object({
                      interfaces: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              name: v.pipe(v.string(), v.description('Interface name')),
                              speed: v.pipe(
                                v.nullable(v.pipe(v.number(), v.integer())),
                                v.description(
                                  'Speed of the interface in Mbit/s (`null` if not applicable)',
                                ),
                              ),
                              carrier: v.pipe(
                                v.boolean(),
                                v.description('Whether the interface is connected'),
                              ),
                              type: v.pipe(v.string(), v.description('Type of the interface')),
                              flags: v.pipe(
                                v.array(v.string()),
                                v.description('Array of address flags'),
                              ),
                              state: v.pipe(v.string(), v.description('State of the interface')),
                              proto_down: v.pipe(
                                v.boolean(),
                                v.description('Whether the interface is administratively down'),
                              ),
                              address: v.pipe(
                                v.string(),
                                v.description('Interface hardware address'),
                              ),
                              broadcast: v.pipe(
                                v.string(),
                                v.description('Interface broadcast address'),
                              ),
                              perm_address: v.pipe(
                                v.string(),
                                v.description('Interface permanent hardware address'),
                              ),
                              stats: v.partial(
                                v.object({
                                  rx_bytes: v.pipe(
                                    v.partial(
                                      v.object({
                                        value: v.pipe(
                                          v.number(),
                                          v.description('Number of received bytes'),
                                        ),
                                        unit: v.pipe(
                                          v.string(),
                                          v.description('Unit of the received bytes'),
                                        ),
                                      }),
                                    ),
                                    v.description('Interface received bytes'),
                                  ),
                                  tx_bytes: v.pipe(
                                    v.partial(
                                      v.object({
                                        value: v.pipe(
                                          v.number(),
                                          v.description('Number of transmitted bytes'),
                                        ),
                                        unit: v.pipe(
                                          v.string(),
                                          v.description('Unit of the transmitted bytes'),
                                        ),
                                      }),
                                    ),
                                    v.description('Interface transmitted bytes'),
                                  ),
                                }),
                              ),
                              addresses: v.pipe(
                                v.nullable(
                                  v.array(
                                    v.partial(
                                      v.object({
                                        address: v.pipe(
                                          v.string(),
                                          v.description('Interface address'),
                                        ),
                                        address_type: v.pipe(
                                          v.string(),
                                          v.description('Type of the interface address'),
                                        ),
                                        broadcast: v.pipe(
                                          v.string(),
                                          v.description('Interface broadcast address'),
                                        ),
                                        broadcast_type: v.pipe(
                                          v.string(),
                                          v.description('Type of the broadcast address'),
                                        ),
                                        local: v.pipe(v.string(), v.description('Local address')),
                                        local_type: v.pipe(
                                          v.string(),
                                          v.description('Type of the local address'),
                                        ),
                                        label: v.pipe(v.string(), v.description('Interface label')),
                                        family: v.pipe(
                                          v.picklist([
                                            'inet',
                                            'inet6',
                                            'link',
                                            'mpls',
                                            'bridge',
                                            '???',
                                          ]),
                                          v.description('Address family'),
                                        ),
                                        flags: v.pipe(
                                          v.array(v.string()),
                                          v.description('Array of address flags'),
                                        ),
                                        prefixlen: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description('Prefix length of the interface address'),
                                        ),
                                        scope: v.pipe(v.string(), v.description('Address scope')),
                                        prefered: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description(
                                            'Preferred lifetime of the address (`4294967295` = forever)',
                                          ),
                                        ),
                                        valid: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description(
                                            'Valid lifetime of the address (`4294967295` = forever)',
                                          ),
                                        ),
                                        cstamp: v.pipe(
                                          v.number(),
                                          v.description('Creation timestamp of the address'),
                                        ),
                                        tstamp: v.pipe(
                                          v.number(),
                                          v.description('Updated timestamp of the address'),
                                        ),
                                      }),
                                    ),
                                  ),
                                ),
                                v.description('Array of associated IPv addresses'),
                              ),
                            }),
                          ),
                        ),
                        v.description('Interface information'),
                        v.metadata({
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
                        }),
                      ),
                    }),
                  ),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                v.intersect([
                  v.lazy(() => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0),
                  Paths1authDeleteResponses404ContentApplication1jsonSchema,
                ]),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
