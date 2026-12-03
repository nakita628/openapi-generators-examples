import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      devices: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Device network table ID',
                                jsonSchemaExamples: [1],
                              }),
                            ),
                            hwaddr: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'MAC address of this device',
                                jsonSchemaExamples: ['00:11:22:33:44:55'],
                              }),
                            ),
                            interface: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Interface this device is connected to',
                                jsonSchemaExamples: ['enp2s0'],
                              }),
                            ),
                            firstSeen: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'Unix timestamp when this device was first seen by your Pi-hole',
                                jsonSchemaExamples: [1664623620],
                              }),
                            ),
                            lastQuery: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'Unix timestamp when your Pi-hole received the last query from this device',
                                jsonSchemaExamples: [1664688620],
                              }),
                            ),
                            numQueries: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'Total number of queries your Pi-hole has received from this device',
                                jsonSchemaExamples: [585462],
                              }),
                            ),
                            macVendor: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description:
                                  "Vendor name associated with the device's MAC address (if available)",
                                jsonSchemaExamples: ['Digital Data Communications Asia Co.,Ltd'],
                              }),
                            ),
                            ips: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  ip: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'Associated IP address (can be IPv4 or IPv6)',
                                      jsonSchemaExamples: ['192.168.1.51'],
                                    }),
                                  ),
                                  name: Schema.optionalKey(
                                    Schema.NullOr(Schema.String).annotate({
                                      description: 'Associated hostname (can be null)',
                                      jsonSchemaExamples: ['ubuntu-server'],
                                    }),
                                  ),
                                  lastSeen: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'Unix timestamp when your Pi-hole has seen this address the last time',
                                      jsonSchemaExamples: [1664688620],
                                    }),
                                  ),
                                  nameUpdated: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'Unix timestamp when device updated its hostname the last time',
                                      jsonSchemaExamples: [1664688620],
                                    }),
                                  ),
                                }),
                              ),
                            ),
                          }),
                        ).annotate({ description: 'Array of devices' }),
                      ),
                    })
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          max_devices: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          max_addresses: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      gateway: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            family: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Address family' }),
                            ),
                            interface: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description:
                                  'Interface name (`null` for a multipath default route without a single outgoing interface)',
                              }),
                            ),
                            address: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description:
                                  'Gateway address (`null` if the default route has no gateway address, e.g. a route via a point-to-point interface)',
                              }),
                            ),
                            local: Schema.optionalKey(
                              Schema.Array(Schema.String).annotate({
                                description: 'Local interface addresses',
                              }),
                            ),
                          }),
                        ).annotate({
                          jsonSchemaExamples: [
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
                    })
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      routes: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            gateway: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Gateway address' }),
                            ),
                            family: Schema.optionalKey(
                              Schema.Literals([
                                'inet',
                                'inet6',
                                'link',
                                'mpls',
                                'bridge',
                                '???',
                              ]).annotate({ description: 'Address family' }),
                            ),
                            table: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description:
                                  'Routing table ID (0 = unspecified, 253 = default, 254 = local, 255 = local, other = user-defined)',
                              }),
                            ),
                            protocol: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Routing protocol' }),
                            ),
                            scope: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Routing scope' }),
                            ),
                            type: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Routing type' }),
                            ),
                            flags: Schema.optionalKey(
                              Schema.Array(Schema.String).annotate({
                                description: 'Array of route flags',
                              }),
                            ),
                            oif: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Outgoing interface' }),
                            ),
                            iif: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Incoming interface' }),
                            ),
                            dst: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Destination address (or "default" for the default route)',
                              }),
                            ),
                            src: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Source address' }),
                            ),
                            prefsrc: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Preferred source address' }),
                            ),
                            priority: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Route priority',
                              }),
                            ),
                            pref: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Route preference',
                              }),
                            ),
                          }),
                        ).annotate({
                          description: 'Array of routes',
                          jsonSchemaExamples: [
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
                    })
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          detailed: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      interfaces: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Interface name' }),
                            ),
                            speed: Schema.optionalKey(
                              Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                                description:
                                  'Speed of the interface in Mbit/s (`null` if not applicable)',
                              }),
                            ),
                            carrier: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Whether the interface is connected',
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Type of the interface' }),
                            ),
                            flags: Schema.optionalKey(
                              Schema.Array(Schema.String).annotate({
                                description: 'Array of address flags',
                              }),
                            ),
                            state: Schema.optionalKey(
                              Schema.String.annotate({ description: 'State of the interface' }),
                            ),
                            proto_down: Schema.optionalKey(
                              Schema.Boolean.annotate({
                                description: 'Whether the interface is administratively down',
                              }),
                            ),
                            address: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Interface hardware address' }),
                            ),
                            broadcast: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Interface broadcast address',
                              }),
                            ),
                            perm_address: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Interface permanent hardware address',
                              }),
                            ),
                            stats: Schema.optionalKey(
                              Schema.Struct({
                                rx_bytes: Schema.optionalKey(
                                  Schema.Struct({
                                    value: Schema.optionalKey(
                                      Schema.Number.annotate({
                                        description: 'Number of received bytes',
                                      }),
                                    ),
                                    unit: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'Unit of the received bytes',
                                      }),
                                    ),
                                  }).annotate({ description: 'Interface received bytes' }),
                                ),
                                tx_bytes: Schema.optionalKey(
                                  Schema.Struct({
                                    value: Schema.optionalKey(
                                      Schema.Number.annotate({
                                        description: 'Number of transmitted bytes',
                                      }),
                                    ),
                                    unit: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'Unit of the transmitted bytes',
                                      }),
                                    ),
                                  }).annotate({ description: 'Interface transmitted bytes' }),
                                ),
                              }),
                            ),
                            addresses: Schema.optionalKey(
                              Schema.NullOr(
                                Schema.Array(
                                  Schema.Struct({
                                    address: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'Interface address' }),
                                    ),
                                    address_type: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'Type of the interface address',
                                      }),
                                    ),
                                    broadcast: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'Interface broadcast address',
                                      }),
                                    ),
                                    broadcast_type: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'Type of the broadcast address',
                                      }),
                                    ),
                                    local: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'Local address' }),
                                    ),
                                    local_type: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'Type of the local address',
                                      }),
                                    ),
                                    label: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'Interface label' }),
                                    ),
                                    family: Schema.optionalKey(
                                      Schema.Literals([
                                        'inet',
                                        'inet6',
                                        'link',
                                        'mpls',
                                        'bridge',
                                        '???',
                                      ]).annotate({ description: 'Address family' }),
                                    ),
                                    flags: Schema.optionalKey(
                                      Schema.Array(Schema.String).annotate({
                                        description: 'Array of address flags',
                                      }),
                                    ),
                                    prefixlen: Schema.optionalKey(
                                      Schema.Number.check(Schema.isInt()).annotate({
                                        description: 'Prefix length of the interface address',
                                      }),
                                    ),
                                    scope: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'Address scope' }),
                                    ),
                                    prefered: Schema.optionalKey(
                                      Schema.Number.check(Schema.isInt()).annotate({
                                        description:
                                          'Preferred lifetime of the address (`4294967295` = forever)',
                                      }),
                                    ),
                                    valid: Schema.optionalKey(
                                      Schema.Number.check(Schema.isInt()).annotate({
                                        description:
                                          'Valid lifetime of the address (`4294967295` = forever)',
                                      }),
                                    ),
                                    cstamp: Schema.optionalKey(
                                      Schema.Number.annotate({
                                        description: 'Creation timestamp of the address',
                                      }),
                                    ),
                                    tstamp: Schema.optionalKey(
                                      Schema.Number.annotate({
                                        description: 'Updated timestamp of the address',
                                      }),
                                    ),
                                  }),
                                ),
                              ).annotate({ description: 'Array of associated IPv addresses' }),
                            ),
                          }),
                        ).annotate({
                          description: 'Interface information',
                          jsonSchemaExamples: [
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
                    })
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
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
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
