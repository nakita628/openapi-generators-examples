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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      devices: Type.Optional(
                        Type.Array(
                          Type.Object({
                            id: Type.Optional(
                              Type.Integer({
                                description: 'Device network table ID',
                                examples: [1],
                              }),
                            ),
                            hwaddr: Type.Optional(
                              Type.String({
                                description: 'MAC address of this device',
                                examples: ['00:11:22:33:44:55'],
                              }),
                            ),
                            interface: Type.Optional(
                              Type.String({
                                description: 'Interface this device is connected to',
                                examples: ['enp2s0'],
                              }),
                            ),
                            firstSeen: Type.Optional(
                              Type.Integer({
                                description:
                                  'Unix timestamp when this device was first seen by your Pi-hole',
                                examples: [1664623620],
                              }),
                            ),
                            lastQuery: Type.Optional(
                              Type.Integer({
                                description:
                                  'Unix timestamp when your Pi-hole received the last query from this device',
                                examples: [1664688620],
                              }),
                            ),
                            numQueries: Type.Optional(
                              Type.Integer({
                                description:
                                  'Total number of queries your Pi-hole has received from this device',
                                examples: [585462],
                              }),
                            ),
                            macVendor: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description:
                                    "Vendor name associated with the device's MAC address (if available)",
                                  examples: ['Digital Data Communications Asia Co.,Ltd'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            ips: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  ip: Type.Optional(
                                    Type.String({
                                      description: 'Associated IP address (can be IPv4 or IPv6)',
                                      examples: ['192.168.1.51'],
                                    }),
                                  ),
                                  name: Type.Optional(
                                    Type.Union([
                                      Type.String({
                                        description: 'Associated hostname (can be null)',
                                        examples: ['ubuntu-server'],
                                      }),
                                      Type.Null(),
                                    ]),
                                  ),
                                  lastSeen: Type.Optional(
                                    Type.Integer({
                                      description:
                                        'Unix timestamp when your Pi-hole has seen this address the last time',
                                      examples: [1664688620],
                                    }),
                                  ),
                                  nameUpdated: Type.Optional(
                                    Type.Integer({
                                      description:
                                        'Unix timestamp when device updated its hostname the last time',
                                      examples: [1664688620],
                                    }),
                                  ),
                                }),
                              ),
                            ),
                          }),
                          { description: 'Array of devices' },
                        ),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          max_devices: Type.Optional(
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
          max_addresses: Type.Optional(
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
      toStandardSchemaV1(
        Type.Object({
          device_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      gateway: Type.Optional(
                        Type.Array(
                          Type.Object({
                            family: Type.Optional(Type.String({ description: 'Address family' })),
                            interface: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description:
                                    'Interface name (`null` for a multipath default route without a single outgoing interface)',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            address: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description:
                                    'Gateway address (`null` if the default route has no gateway address, e.g. a route via a point-to-point interface)',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            local: Type.Optional(
                              Type.Array(Type.String(), {
                                description: 'Local interface addresses',
                              }),
                            ),
                          }),
                          {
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
                          },
                        ),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      routes: Type.Optional(
                        Type.Array(
                          Type.Object({
                            gateway: Type.Optional(Type.String({ description: 'Gateway address' })),
                            family: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('inet'),
                                  Type.Literal('inet6'),
                                  Type.Literal('link'),
                                  Type.Literal('mpls'),
                                  Type.Literal('bridge'),
                                  Type.Literal('???'),
                                ],
                                { description: 'Address family' },
                              ),
                            ),
                            table: Type.Optional(
                              Type.Integer({
                                description:
                                  'Routing table ID (0 = unspecified, 253 = default, 254 = local, 255 = local, other = user-defined)',
                              }),
                            ),
                            protocol: Type.Optional(
                              Type.String({ description: 'Routing protocol' }),
                            ),
                            scope: Type.Optional(Type.String({ description: 'Routing scope' })),
                            type: Type.Optional(Type.String({ description: 'Routing type' })),
                            flags: Type.Optional(
                              Type.Array(Type.String(), { description: 'Array of route flags' }),
                            ),
                            oif: Type.Optional(Type.String({ description: 'Outgoing interface' })),
                            iif: Type.Optional(Type.String({ description: 'Incoming interface' })),
                            dst: Type.Optional(
                              Type.String({
                                description:
                                  'Destination address (or "default" for the default route)',
                              }),
                            ),
                            src: Type.Optional(Type.String({ description: 'Source address' })),
                            prefsrc: Type.Optional(
                              Type.String({ description: 'Preferred source address' }),
                            ),
                            priority: Type.Optional(
                              Type.Integer({ description: 'Route priority' }),
                            ),
                            pref: Type.Optional(Type.Integer({ description: 'Route preference' })),
                          }),
                          {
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
                          },
                        ),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          detailed: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object({
                      interfaces: Type.Optional(
                        Type.Array(
                          Type.Object({
                            name: Type.Optional(Type.String({ description: 'Interface name' })),
                            speed: Type.Optional(
                              Type.Union([
                                Type.Integer({
                                  description:
                                    'Speed of the interface in Mbit/s (`null` if not applicable)',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            carrier: Type.Optional(
                              Type.Boolean({ description: 'Whether the interface is connected' }),
                            ),
                            type: Type.Optional(
                              Type.String({ description: 'Type of the interface' }),
                            ),
                            flags: Type.Optional(
                              Type.Array(Type.String(), { description: 'Array of address flags' }),
                            ),
                            state: Type.Optional(
                              Type.String({ description: 'State of the interface' }),
                            ),
                            proto_down: Type.Optional(
                              Type.Boolean({
                                description: 'Whether the interface is administratively down',
                              }),
                            ),
                            address: Type.Optional(
                              Type.String({ description: 'Interface hardware address' }),
                            ),
                            broadcast: Type.Optional(
                              Type.String({ description: 'Interface broadcast address' }),
                            ),
                            perm_address: Type.Optional(
                              Type.String({ description: 'Interface permanent hardware address' }),
                            ),
                            stats: Type.Optional(
                              Type.Object({
                                rx_bytes: Type.Optional(
                                  Type.Object(
                                    {
                                      value: Type.Optional(
                                        Type.Number({ description: 'Number of received bytes' }),
                                      ),
                                      unit: Type.Optional(
                                        Type.String({ description: 'Unit of the received bytes' }),
                                      ),
                                    },
                                    { description: 'Interface received bytes' },
                                  ),
                                ),
                                tx_bytes: Type.Optional(
                                  Type.Object(
                                    {
                                      value: Type.Optional(
                                        Type.Number({ description: 'Number of transmitted bytes' }),
                                      ),
                                      unit: Type.Optional(
                                        Type.String({
                                          description: 'Unit of the transmitted bytes',
                                        }),
                                      ),
                                    },
                                    { description: 'Interface transmitted bytes' },
                                  ),
                                ),
                              }),
                            ),
                            addresses: Type.Optional(
                              Type.Union([
                                Type.Array(
                                  Type.Object({
                                    address: Type.Optional(
                                      Type.String({ description: 'Interface address' }),
                                    ),
                                    address_type: Type.Optional(
                                      Type.String({ description: 'Type of the interface address' }),
                                    ),
                                    broadcast: Type.Optional(
                                      Type.String({ description: 'Interface broadcast address' }),
                                    ),
                                    broadcast_type: Type.Optional(
                                      Type.String({ description: 'Type of the broadcast address' }),
                                    ),
                                    local: Type.Optional(
                                      Type.String({ description: 'Local address' }),
                                    ),
                                    local_type: Type.Optional(
                                      Type.String({ description: 'Type of the local address' }),
                                    ),
                                    label: Type.Optional(
                                      Type.String({ description: 'Interface label' }),
                                    ),
                                    family: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.Literal('inet'),
                                          Type.Literal('inet6'),
                                          Type.Literal('link'),
                                          Type.Literal('mpls'),
                                          Type.Literal('bridge'),
                                          Type.Literal('???'),
                                        ],
                                        { description: 'Address family' },
                                      ),
                                    ),
                                    flags: Type.Optional(
                                      Type.Array(Type.String(), {
                                        description: 'Array of address flags',
                                      }),
                                    ),
                                    prefixlen: Type.Optional(
                                      Type.Integer({
                                        description: 'Prefix length of the interface address',
                                      }),
                                    ),
                                    scope: Type.Optional(
                                      Type.String({ description: 'Address scope' }),
                                    ),
                                    prefered: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'Preferred lifetime of the address (`4294967295` = forever)',
                                      }),
                                    ),
                                    valid: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'Valid lifetime of the address (`4294967295` = forever)',
                                      }),
                                    ),
                                    cstamp: Type.Optional(
                                      Type.Number({
                                        description: 'Creation timestamp of the address',
                                      }),
                                    ),
                                    tstamp: Type.Optional(
                                      Type.Number({
                                        description: 'Updated timestamp of the address',
                                      }),
                                    ),
                                  }),
                                  { description: 'Array of associated IPv addresses' },
                                ),
                                Type.Null(),
                              ]),
                            ),
                          }),
                          {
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
                          },
                        ),
                      ),
                    }),
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    Paths1authDeleteResponses404ContentApplication1jsonSchema,
                  ]),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
