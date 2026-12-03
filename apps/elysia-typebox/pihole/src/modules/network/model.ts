import { t, type UnwrapSchema } from 'elysia'

export const NetworkModel = {
  get_networkQuery: t.Object({
    max_devices: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    max_addresses: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  get_networkResponse200: t.Intersect([
    t.Object({
      devices: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 1,
                description: 'Device network table ID',
              }),
            ),
            hwaddr: t.Optional(
              t.String({ example: '00:11:22:33:44:55', description: 'MAC address of this device' }),
            ),
            interface: t.Optional(
              t.String({ example: 'enp2s0', description: 'Interface this device is connected to' }),
            ),
            firstSeen: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 1664623620,
                description: 'Unix timestamp when this device was first seen by your Pi-hole',
              }),
            ),
            lastQuery: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 1664688620,
                description:
                  'Unix timestamp when your Pi-hole received the last query from this device',
              }),
            ),
            numQueries: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 585462,
                description: 'Total number of queries your Pi-hole has received from this device',
              }),
            ),
            macVendor: t.Optional(
              t.Union([
                t.String({
                  example: 'Digital Data Communications Asia Co.,Ltd',
                  description:
                    "Vendor name associated with the device's MAC address (if available)",
                }),
                t.Null(),
              ]),
            ),
            ips: t.Optional(
              t.Array(
                t.Object({
                  ip: t.Optional(
                    t.String({
                      example: '192.168.1.51',
                      description: 'Associated IP address (can be IPv4 or IPv6)',
                    }),
                  ),
                  name: t.Optional(
                    t.Union([
                      t.String({
                        example: 'ubuntu-server',
                        description: 'Associated hostname (can be null)',
                      }),
                      t.Null(),
                    ]),
                  ),
                  lastSeen: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      example: 1664688620,
                      description:
                        'Unix timestamp when your Pi-hole has seen this address the last time',
                    }),
                  ),
                  nameUpdated: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      example: 1664688620,
                      description: 'Unix timestamp when device updated its hostname the last time',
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
    t.Unknown(),
  ]),
  get_networkResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_deviceParams: t.Object({ device_id: t.Integer({ maximum: 9007199254740991 }) }),
  delete_deviceResponse400: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_deviceResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  delete_deviceResponse404: t.Unknown(),
  get_gatewayResponse200: t.Intersect([
    t.Object({
      gateway: t.Optional(
        t.Array(
          t.Object({
            family: t.Optional(t.String({ description: 'Address family' })),
            interface: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Interface name (`null` for a multipath default route without a single outgoing interface)',
                }),
                t.Null(),
              ]),
            ),
            address: t.Optional(
              t.Union([
                t.String({
                  description:
                    'Gateway address (`null` if the default route has no gateway address, e.g. a route via a point-to-point interface)',
                }),
                t.Null(),
              ]),
            ),
            local: t.Optional(t.Array(t.String(), { description: 'Local interface addresses' })),
          }),
          {
            example: [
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
          },
        ),
      ),
    }),
    t.Unknown(),
  ]),
  get_gatewayResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_routesQuery: t.Object({ detailed: t.Optional(t.Boolean()) }),
  get_routesResponse200: t.Intersect([
    t.Object({
      routes: t.Optional(
        t.Array(
          t.Object({
            gateway: t.Optional(t.String({ description: 'Gateway address' })),
            family: t.Optional(
              t.UnionEnum(['inet', 'inet6', 'link', 'mpls', 'bridge', '???'], {
                description: 'Address family',
                default: undefined,
              }),
            ),
            table: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'Routing table ID (0 = unspecified, 253 = default, 254 = local, 255 = local, other = user-defined)',
              }),
            ),
            protocol: t.Optional(t.String({ description: 'Routing protocol' })),
            scope: t.Optional(t.String({ description: 'Routing scope' })),
            type: t.Optional(t.String({ description: 'Routing type' })),
            flags: t.Optional(t.Array(t.String(), { description: 'Array of route flags' })),
            oif: t.Optional(t.String({ description: 'Outgoing interface' })),
            iif: t.Optional(t.String({ description: 'Incoming interface' })),
            dst: t.Optional(
              t.String({ description: 'Destination address (or "default" for the default route)' }),
            ),
            src: t.Optional(t.String({ description: 'Source address' })),
            prefsrc: t.Optional(t.String({ description: 'Preferred source address' })),
            priority: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Route priority' }),
            ),
            pref: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Route preference' }),
            ),
          }),
          {
            example: [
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
            description: 'Array of routes',
          },
        ),
      ),
    }),
    t.Unknown(),
  ]),
  get_routesResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
  get_interfacesResponse200: t.Intersect([
    t.Object({
      interfaces: t.Optional(
        t.Array(
          t.Object({
            name: t.Optional(t.String({ description: 'Interface name' })),
            speed: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Speed of the interface in Mbit/s (`null` if not applicable)',
                }),
                t.Null(),
              ]),
            ),
            carrier: t.Optional(t.Boolean({ description: 'Whether the interface is connected' })),
            type: t.Optional(t.String({ description: 'Type of the interface' })),
            flags: t.Optional(t.Array(t.String(), { description: 'Array of address flags' })),
            state: t.Optional(t.String({ description: 'State of the interface' })),
            proto_down: t.Optional(
              t.Boolean({ description: 'Whether the interface is administratively down' }),
            ),
            address: t.Optional(t.String({ description: 'Interface hardware address' })),
            broadcast: t.Optional(t.String({ description: 'Interface broadcast address' })),
            perm_address: t.Optional(
              t.String({ description: 'Interface permanent hardware address' }),
            ),
            stats: t.Optional(
              t.Object({
                rx_bytes: t.Optional(
                  t.Object(
                    {
                      value: t.Optional(t.Number({ description: 'Number of received bytes' })),
                      unit: t.Optional(t.String({ description: 'Unit of the received bytes' })),
                    },
                    { description: 'Interface received bytes' },
                  ),
                ),
                tx_bytes: t.Optional(
                  t.Object(
                    {
                      value: t.Optional(t.Number({ description: 'Number of transmitted bytes' })),
                      unit: t.Optional(t.String({ description: 'Unit of the transmitted bytes' })),
                    },
                    { description: 'Interface transmitted bytes' },
                  ),
                ),
              }),
            ),
            addresses: t.Optional(
              t.Union([
                t.Array(
                  t.Object({
                    address: t.Optional(t.String({ description: 'Interface address' })),
                    address_type: t.Optional(
                      t.String({ description: 'Type of the interface address' }),
                    ),
                    broadcast: t.Optional(t.String({ description: 'Interface broadcast address' })),
                    broadcast_type: t.Optional(
                      t.String({ description: 'Type of the broadcast address' }),
                    ),
                    local: t.Optional(t.String({ description: 'Local address' })),
                    local_type: t.Optional(t.String({ description: 'Type of the local address' })),
                    label: t.Optional(t.String({ description: 'Interface label' })),
                    family: t.Optional(
                      t.UnionEnum(['inet', 'inet6', 'link', 'mpls', 'bridge', '???'], {
                        description: 'Address family',
                        default: undefined,
                      }),
                    ),
                    flags: t.Optional(
                      t.Array(t.String(), { description: 'Array of address flags' }),
                    ),
                    prefixlen: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Prefix length of the interface address',
                      }),
                    ),
                    scope: t.Optional(t.String({ description: 'Address scope' })),
                    prefered: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Preferred lifetime of the address (`4294967295` = forever)',
                      }),
                    ),
                    valid: t.Optional(
                      t.Integer({
                        maximum: 9007199254740991,
                        description: 'Valid lifetime of the address (`4294967295` = forever)',
                      }),
                    ),
                    cstamp: t.Optional(
                      t.Number({ description: 'Creation timestamp of the address' }),
                    ),
                    tstamp: t.Optional(
                      t.Number({ description: 'Updated timestamp of the address' }),
                    ),
                  }),
                  { description: 'Array of associated IPv addresses' },
                ),
                t.Null(),
              ]),
            ),
          }),
          {
            example: [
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
            description: 'Interface information',
          },
        ),
      ),
    }),
    t.Unknown(),
  ]),
  get_interfacesResponse401: t.Intersect([t.Unknown(), t.Unknown()]),
} as const

export type NetworkModel = {
  [k in keyof typeof NetworkModel]: UnwrapSchema<(typeof NetworkModel)[k]>
}
