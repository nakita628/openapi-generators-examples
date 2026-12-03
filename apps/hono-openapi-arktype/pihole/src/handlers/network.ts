import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type(
                  type({
                    'devices?': type(
                      type({
                        'id?': type('number.integer').describe('Device network table ID'),
                        'hwaddr?': type('string').describe('MAC address of this device'),
                        'interface?': type('string').describe(
                          'Interface this device is connected to',
                        ),
                        'firstSeen?': type('number.integer').describe(
                          'Unix timestamp when this device was first seen by your Pi-hole',
                        ),
                        'lastQuery?': type('number.integer').describe(
                          'Unix timestamp when your Pi-hole received the last query from this device',
                        ),
                        'numQueries?': type('number.integer').describe(
                          'Total number of queries your Pi-hole has received from this device',
                        ),
                        'macVendor?': type('string | null').describe(
                          "Vendor name associated with the device's MAC address (if available)",
                        ),
                        'ips?': type(
                          type({
                            'ip?': type('string').describe(
                              'Associated IP address (can be IPv4 or IPv6)',
                            ),
                            'name?': type('string | null').describe(
                              'Associated hostname (can be null)',
                            ),
                            'lastSeen?': type('number.integer').describe(
                              'Unix timestamp when your Pi-hole has seen this address the last time',
                            ),
                            'nameUpdated?': type('number.integer').describe(
                              'Unix timestamp when device updated its hostname the last time',
                            ),
                          }),
                        ).array(),
                      }),
                    )
                      .array()
                      .describe('Array of devices'),
                  }),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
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
      type({
        'max_devices?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'max_addresses?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type(Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0).and(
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
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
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
      type({
        device_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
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
                type(
                  type({
                    'gateway?': type(
                      type({
                        'family?': type('string').describe('Address family'),
                        'interface?': type('string | null').describe(
                          'Interface name (`null` for a multipath default route without a single outgoing interface)',
                        ),
                        'address?': type('string | null').describe(
                          'Gateway address (`null` if the default route has no gateway address, e.g. a route via a point-to-point interface)',
                        ),
                        'local?': type('string[]').describe('Local interface addresses'),
                      }),
                    ).array(),
                  }),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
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
                type(
                  type({
                    'routes?': type(
                      type({
                        'gateway?': type('string').describe('Gateway address'),
                        'family?': type(
                          "'inet' | 'inet6' | 'link' | 'mpls' | 'bridge' | '???'",
                        ).describe('Address family'),
                        'table?': type('number.integer').describe(
                          'Routing table ID (0 = unspecified, 253 = default, 254 = local, 255 = local, other = user-defined)',
                        ),
                        'protocol?': type('string').describe('Routing protocol'),
                        'scope?': type('string').describe('Routing scope'),
                        'type?': type('string').describe('Routing type'),
                        'flags?': type('string[]').describe('Array of route flags'),
                        'oif?': type('string').describe('Outgoing interface'),
                        'iif?': type('string').describe('Incoming interface'),
                        'dst?': type('string').describe(
                          'Destination address (or "default" for the default route)',
                        ),
                        'src?': type('string').describe('Source address'),
                        'prefsrc?': type('string').describe('Preferred source address'),
                        'priority?': type('number.integer').describe('Route priority'),
                        'pref?': type('number.integer').describe('Route preference'),
                      }),
                    )
                      .array()
                      .describe('Array of routes'),
                  }),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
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
      type({
        'detailed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
                type(
                  type({
                    'interfaces?': type(
                      type({
                        'name?': type('string').describe('Interface name'),
                        'speed?': type('number.integer | null').describe(
                          'Speed of the interface in Mbit/s (`null` if not applicable)',
                        ),
                        'carrier?': type('boolean').describe('Whether the interface is connected'),
                        'type?': type('string').describe('Type of the interface'),
                        'flags?': type('string[]').describe('Array of address flags'),
                        'state?': type('string').describe('State of the interface'),
                        'proto_down?': type('boolean').describe(
                          'Whether the interface is administratively down',
                        ),
                        'address?': type('string').describe('Interface hardware address'),
                        'broadcast?': type('string').describe('Interface broadcast address'),
                        'perm_address?': type('string').describe(
                          'Interface permanent hardware address',
                        ),
                        'stats?': type({
                          'rx_bytes?': type({
                            'value?': type('number').describe('Number of received bytes'),
                            'unit?': type('string').describe('Unit of the received bytes'),
                          }).describe('Interface received bytes'),
                          'tx_bytes?': type({
                            'value?': type('number').describe('Number of transmitted bytes'),
                            'unit?': type('string').describe('Unit of the transmitted bytes'),
                          }).describe('Interface transmitted bytes'),
                        }),
                        'addresses?': type(
                          type(
                            type({
                              'address?': type('string').describe('Interface address'),
                              'address_type?': type('string').describe(
                                'Type of the interface address',
                              ),
                              'broadcast?': type('string').describe('Interface broadcast address'),
                              'broadcast_type?': type('string').describe(
                                'Type of the broadcast address',
                              ),
                              'local?': type('string').describe('Local address'),
                              'local_type?': type('string').describe('Type of the local address'),
                              'label?': type('string').describe('Interface label'),
                              'family?': type(
                                "'inet' | 'inet6' | 'link' | 'mpls' | 'bridge' | '???'",
                              ).describe('Address family'),
                              'flags?': type('string[]').describe('Array of address flags'),
                              'prefixlen?': type('number.integer').describe(
                                'Prefix length of the interface address',
                              ),
                              'scope?': type('string').describe('Address scope'),
                              'prefered?': type('number.integer').describe(
                                'Preferred lifetime of the address (`4294967295` = forever)',
                              ),
                              'valid?': type('number.integer').describe(
                                'Valid lifetime of the address (`4294967295` = forever)',
                              ),
                              'cstamp?': type('number').describe(
                                'Creation timestamp of the address',
                              ),
                              'tstamp?': type('number').describe(
                                'Updated timestamp of the address',
                              ),
                            }),
                          ).array(),
                        )
                          .or('null')
                          .describe('Array of associated IPv addresses'),
                      }),
                    )
                      .array()
                      .describe('Interface information'),
                  }),
                ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
              ),
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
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
