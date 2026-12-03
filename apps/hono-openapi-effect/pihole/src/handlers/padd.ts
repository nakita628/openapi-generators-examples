import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const paddHandler = new Hono().get(
  '/padd',
  describeRoute({
    summary: 'Get summarized data for PADD',
    tags: ['PADD'],
    operationId: 'get_padd',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                (() => {
                  const M0 = Schema.Struct({
                    recent_blocked: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Most recent blocked domain',
                        jsonSchemaExamples: ['bad.example.com'],
                      }),
                    ),
                    top_domain: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Most requested domain',
                        jsonSchemaExamples: ['good.example.com'],
                      }),
                    ),
                    top_blocked: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Most blocked domain',
                        jsonSchemaExamples: ['bad.example.com'],
                      }),
                    ),
                    top_client: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Most active client',
                        jsonSchemaExamples: ['localhost'],
                      }),
                    ),
                    active_clients: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Number of active clients',
                        jsonSchemaExamples: [22],
                      }),
                    ),
                    gravity_size: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Gravity list size',
                        jsonSchemaExamples: [225382],
                      }),
                    ),
                    blocking: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Blocking status',
                        jsonSchemaExamples: ['enabled'],
                      }),
                    ),
                    queries: Schema.optionalKey(
                      Schema.Struct({
                        total: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Total number of queries within the last 24 hours',
                            jsonSchemaExamples: [92258],
                          }),
                        ),
                        blocked: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of blocked queries',
                            jsonSchemaExamples: [4784],
                          }),
                        ),
                        percent_blocked: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Percentage of blocked queries',
                            jsonSchemaExamples: [5.18],
                          }),
                        ),
                        query_frequency: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Average number of queries per second',
                            jsonSchemaExamples: [1.1],
                          }),
                        ),
                      }),
                    ),
                    cache: Schema.optionalKey(
                      Schema.Struct({
                        size: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Total cache size',
                            jsonSchemaExamples: [10000],
                          }),
                        ),
                        inserted: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of inserted cache entries',
                            jsonSchemaExamples: [233],
                          }),
                        ),
                        evicted: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of evicted cache entries',
                            jsonSchemaExamples: [0],
                          }),
                        ),
                      }),
                    ),
                    iface: Schema.optionalKey(
                      Schema.Struct({
                        v4: Schema.optionalKey(
                          Schema.Struct({
                            addr: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description: 'Primary address',
                                jsonSchemaExamples: ['192.168.2.11'],
                              }),
                            ),
                            rx_bytes: Schema.optionalKey(
                              Schema.Struct({
                                value: Schema.optionalKey(
                                  Schema.Number.annotate({ jsonSchemaExamples: [76.46] }),
                                ),
                                unit: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: ['G'] }),
                                ),
                              }).annotate({ description: 'Received bytes' }),
                            ),
                            tx_bytes: Schema.optionalKey(
                              Schema.Struct({
                                value: Schema.optionalKey(
                                  Schema.Number.annotate({ jsonSchemaExamples: [68.58] }),
                                ),
                                unit: Schema.optionalKey(
                                  Schema.String.annotate({ jsonSchemaExamples: ['G'] }),
                                ),
                              }).annotate({ description: 'Transmitted bytes' }),
                            ),
                            num_addrs: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Number of addresses on the interface',
                                jsonSchemaExamples: [1],
                              }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Interface name',
                                jsonSchemaExamples: ['eth0'],
                              }),
                            ),
                            gw_addr: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description: 'Gateway address',
                                jsonSchemaExamples: ['192.168.2.1'],
                              }),
                            ),
                          }).annotate({ description: 'IPv4 interface' }),
                        ),
                        v6: Schema.optionalKey(
                          Schema.Struct({
                            addr: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description: 'Primary address',
                                jsonSchemaExamples: ['fe80::b0e4:1b1e:7b7d:5855'],
                              }),
                            ),
                            num_addrs: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Number of addresses on the interface',
                                jsonSchemaExamples: [3],
                              }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Interface name',
                                jsonSchemaExamples: ['eth0'],
                              }),
                            ),
                            gw_addr: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description: 'Gateway address',
                                jsonSchemaExamples: ['fe80::b0e4:1b1e:7b7d:1b1e'],
                              }),
                            ),
                          }).annotate({ description: 'IPv6 interface' }),
                        ),
                      }).annotate({ description: 'Default interfaces' }),
                    ),
                    node_name: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "Pi-hole host's name",
                        jsonSchemaExamples: ['pihole'],
                      }),
                    ),
                    host_model: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Host model',
                        jsonSchemaExamples: ['Raspberry Pi 3 Model B Plus Rev 1.3'],
                      }),
                    ),
                    config: Schema.optionalKey(
                      Schema.Struct({
                        dhcp_active: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'DHCP server status',
                            jsonSchemaExamples: [true],
                          }),
                        ),
                        dhcp_start: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'DHCP start address',
                            jsonSchemaExamples: ['192.168.0.1'],
                          }),
                        ),
                        dhcp_end: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'DHCP end address',
                            jsonSchemaExamples: ['192.168.0.254'],
                          }),
                        ),
                        dhcp_ipv6: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'DHCPv6 server status',
                            jsonSchemaExamples: [false],
                          }),
                        ),
                        dns_domain: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'DNS domain',
                            jsonSchemaExamples: ['lan'],
                          }),
                        ),
                        dns_port: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'DNS port',
                            jsonSchemaExamples: [53],
                          }),
                        ),
                        dns_num_upstreams: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of upstream DNS servers',
                            jsonSchemaExamples: [1],
                          }),
                        ),
                        dns_dnssec: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'DNSSEC status',
                            jsonSchemaExamples: [true],
                          }),
                        ),
                        dns_revServer_active: Schema.optionalKey(
                          Schema.Boolean.annotate({
                            description: 'Reverse DNS server status',
                            jsonSchemaExamples: [false],
                          }),
                        ),
                        privacy_level: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Privacy level',
                            jsonSchemaExamples: [0],
                          }),
                        ),
                      }).annotate({ description: 'Pi-hole configuration (excerpt)' }),
                    ),
                    '%cpu': Schema.optionalKey(
                      Schema.Number.annotate({ description: 'CPU usage', jsonSchemaExamples: [0] }),
                    ),
                    '%mem': Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Memory usage',
                        jsonSchemaExamples: [1.5],
                      }),
                    ),
                    pid: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: "FTL's process ID",
                        jsonSchemaExamples: [1639],
                      }),
                    ),
                    sensors: Schema.optionalKey(
                      Schema.Struct({
                        cpu_temp: Schema.optionalKey(
                          Schema.NullOr(Schema.Number).annotate({
                            description: 'CPU temperature',
                            jsonSchemaExamples: [45],
                          }),
                        ),
                        hot_limit: Schema.optionalKey(
                          Schema.Number.annotate({
                            description: 'Temperature limit',
                            jsonSchemaExamples: [80],
                          }),
                        ),
                        unit: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Temperature unit',
                            jsonSchemaExamples: ['C'],
                          }),
                        ),
                      }),
                    ),
                  })
                  const M1 = Schema.Struct({
                    system: Schema.optionalKey(
                      Schema.Struct({
                        uptime: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'How long the system has been running (seconds)',
                            jsonSchemaExamples: [67906],
                          }),
                        ),
                        memory: Schema.optionalKey(
                          Schema.Struct({
                            ram: Schema.optionalKey(
                              Schema.Struct({
                                total: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Total RAM',
                                    jsonSchemaExamples: [10317877],
                                  }),
                                ),
                                free: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Total free RAM',
                                    jsonSchemaExamples: [308736],
                                  }),
                                ),
                                used: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Used RAM',
                                    jsonSchemaExamples: [8920416],
                                  }),
                                ),
                                available: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Total available RAM',
                                    jsonSchemaExamples: [972304],
                                  }),
                                ),
                                '%used': Schema.optionalKey(
                                  Schema.Number.annotate({
                                    description: 'Used RAM in percent',
                                    jsonSchemaExamples: [26.854],
                                  }),
                                ),
                              }).annotate({ description: 'RAM' }),
                            ),
                            swap: Schema.optionalKey(
                              Schema.Struct({
                                total: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Total swap',
                                    jsonSchemaExamples: [10317877],
                                  }),
                                ),
                                used: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Used swap',
                                    jsonSchemaExamples: [8920416],
                                  }),
                                ),
                                free: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Total free swap memory',
                                    jsonSchemaExamples: [308736],
                                  }),
                                ),
                                '%used': Schema.optionalKey(
                                  Schema.Number.annotate({
                                    description: 'Used swap in percent',
                                    jsonSchemaExamples: [1.67],
                                  }),
                                ),
                              }).annotate({ description: 'swap memory' }),
                            ),
                          }).annotate({ description: 'Memory info given in kilobytes' }),
                        ),
                        procs: Schema.optionalKey(
                          Schema.Number.check(Schema.isInt()).annotate({
                            description: 'Number of current processes',
                            jsonSchemaExamples: [1452],
                          }),
                        ),
                        cpu: Schema.optionalKey(
                          Schema.Struct({
                            nprocs: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Number of available processors',
                                jsonSchemaExamples: [8],
                              }),
                            ),
                            '%cpu': Schema.optionalKey(
                              Schema.Number.annotate({
                                description:
                                  'Total CPU usage in percent (may be higher than 100% on multi-core systems and negative if the value cannot be computed)',
                                jsonSchemaExamples: [0],
                              }),
                            ),
                            load: Schema.optionalKey(
                              Schema.Struct({
                                raw: Schema.optionalKey(
                                  Schema.Array(Schema.Number).annotate({
                                    description: 'raw values',
                                    jsonSchemaExamples: [[0.58, 0.65, 0.67]],
                                  }),
                                ),
                                percent: Schema.optionalKey(
                                  Schema.Array(Schema.Number).annotate({
                                    description: 'raw values',
                                    jsonSchemaExamples: [[7.25, 8.125, 8.375]],
                                  }),
                                ),
                              }).annotate({ description: '1, 5, and 15 minute load averages' }),
                            ),
                          }).annotate({ description: 'CPU info' }),
                        ),
                        ftl: Schema.optionalKey(
                          Schema.Struct({
                            '%mem': Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'Percentage of total RAM memory used by FTL',
                                jsonSchemaExamples: [0.1],
                              }),
                            ),
                            '%cpu': Schema.optionalKey(
                              Schema.Number.annotate({
                                description: 'Percentage of total CPU used by FTL',
                                jsonSchemaExamples: [1.2],
                              }),
                            ),
                          }).annotate({ description: 'FTL process info' }),
                        ),
                      }),
                    ),
                  })
                  const M2 = Schema.Struct({
                    version: Schema.optionalKey(
                      Schema.Struct({
                        core: Schema.optionalKey(
                          Schema.Struct({
                            local: Schema.optionalKey(
                              Schema.Struct({
                                branch: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description: 'Local Pi-hole Core branch',
                                    jsonSchemaExamples: ['development'],
                                  }),
                                ),
                                version: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description: 'Local Pi-hole Core version',
                                    jsonSchemaExamples: ['v6.1'],
                                  }),
                                ),
                                hash: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description: 'Local Pi-hole Core hash',
                                    jsonSchemaExamples: ['955e36a9'],
                                  }),
                                ),
                              }),
                            ),
                            remote: Schema.optionalKey(
                              Schema.Struct({
                                version: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description:
                                      'Remote (Github) Pi-hole Core version (null if on custom branch)',
                                    jsonSchemaExamples: ['v6.1'],
                                  }),
                                ),
                                hash: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description: 'Remote (Github) Pi-hole Core hash',
                                    jsonSchemaExamples: ['955e36a9'],
                                  }),
                                ),
                              }),
                            ),
                          }),
                        ),
                        web: Schema.optionalKey(
                          Schema.Struct({
                            local: Schema.optionalKey(
                              Schema.Struct({
                                branch: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description: 'Local Pi-hole Web branch',
                                    jsonSchemaExamples: ['devel'],
                                  }),
                                ),
                                version: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description: 'Local Pi-hole Web version',
                                    jsonSchemaExamples: ['v6.1'],
                                  }),
                                ),
                                hash: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description: 'Local Pi-hole Web hash',
                                    jsonSchemaExamples: ['f69f7e88'],
                                  }),
                                ),
                              }),
                            ),
                            remote: Schema.optionalKey(
                              Schema.Struct({
                                version: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description:
                                      'Remote (Github) Pi-hole Web version (null if on custom branch)',
                                    jsonSchemaExamples: ['v6.1'],
                                  }),
                                ),
                                hash: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description: 'Remote (Github) Pi-hole Web hash',
                                    jsonSchemaExamples: ['f69f7e88'],
                                  }),
                                ),
                              }),
                            ),
                          }),
                        ),
                        ftl: Schema.optionalKey(
                          Schema.Struct({
                            local: Schema.optionalKey(
                              Schema.Struct({
                                branch: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description: 'Local Pi-hole FTL branch',
                                    jsonSchemaExamples: ['development'],
                                  }),
                                ),
                                version: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description: 'Local Pi-hole FTL version',
                                    jsonSchemaExamples: ['v6.1'],
                                  }),
                                ),
                                hash: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description: 'Local Pi-hole FTL hash',
                                    jsonSchemaExamples: ['64441ed6-dirty'],
                                  }),
                                ),
                                date: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description: 'Build time of your local Pi-hole FTL',
                                    jsonSchemaExamples: ['2023-01-09 20:25:24 +0100'],
                                  }),
                                ),
                              }),
                            ),
                            remote: Schema.optionalKey(
                              Schema.Struct({
                                version: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description:
                                      'Remote (Github) Pi-hole FTL version (null if on custom branch)',
                                    jsonSchemaExamples: ['v6.1'],
                                  }),
                                ),
                                hash: Schema.optionalKey(
                                  Schema.NullOr(Schema.String).annotate({
                                    description: 'Remote (Github) Pi-hole FTL hash',
                                    jsonSchemaExamples: ['64441ed6'],
                                  }),
                                ),
                              }),
                            ),
                          }),
                        ),
                        docker: Schema.optionalKey(
                          Schema.Struct({
                            local: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description:
                                  'Local Pi-hole Docker image version (`null` if not running in Docker)',
                                jsonSchemaExamples: ['v6.1'],
                              }),
                            ),
                            remote: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description:
                                  'Remote (Docker Hub) Pi-hole Docker image version (`null` if not running in Docker)',
                                jsonSchemaExamples: ['v6.1'],
                              }),
                            ),
                          }),
                        ),
                      }),
                    ),
                  })
                  const M3 = Paths1authDeleteResponses404ContentApplication1jsonSchema
                  const isAll = (
                    input: unknown,
                  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
                    Schema.is(M0)(input) &&
                    Schema.is(M1)(input) &&
                    Schema.is(M2)(input) &&
                    Schema.is(M3)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                          Schema.decodeUnknownEffect(M2)(input),
                          Schema.decodeUnknownEffect(M3)(input),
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
                  const M0 = Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Struct({
                        key: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Machine-readable error type',
                            jsonSchemaExamples: ['unauthorized'],
                          }),
                        ),
                        message: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'Human-readable error message',
                            jsonSchemaExamples: ['Unauthorized'],
                          }),
                        ),
                        hint: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description: 'No additional data available',
                            jsonSchemaExamples: [null],
                          }),
                        ),
                      }),
                    ),
                  }).annotate({ description: 'Authentication required' })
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
        full: Schema.optionalKey(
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
