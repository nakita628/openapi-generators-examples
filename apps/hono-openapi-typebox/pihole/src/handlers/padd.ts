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
              toStandardSchemaV1(
                Type.Intersect([
                  Type.Object({
                    recent_blocked: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'Most recent blocked domain',
                          examples: ['bad.example.com'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    top_domain: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'Most requested domain',
                          examples: ['good.example.com'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    top_blocked: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'Most blocked domain',
                          examples: ['bad.example.com'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    top_client: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Most active client', examples: ['localhost'] }),
                        Type.Null(),
                      ]),
                    ),
                    active_clients: Type.Optional(
                      Type.Integer({ description: 'Number of active clients', examples: [22] }),
                    ),
                    gravity_size: Type.Optional(
                      Type.Integer({ description: 'Gravity list size', examples: [225382] }),
                    ),
                    blocking: Type.Optional(
                      Type.String({ description: 'Blocking status', examples: ['enabled'] }),
                    ),
                    queries: Type.Optional(
                      Type.Object({
                        total: Type.Optional(
                          Type.Integer({
                            description: 'Total number of queries within the last 24 hours',
                            examples: [92258],
                          }),
                        ),
                        blocked: Type.Optional(
                          Type.Integer({
                            description: 'Number of blocked queries',
                            examples: [4784],
                          }),
                        ),
                        percent_blocked: Type.Optional(
                          Type.Number({
                            description: 'Percentage of blocked queries',
                            examples: [5.18],
                          }),
                        ),
                        query_frequency: Type.Optional(
                          Type.Number({
                            description: 'Average number of queries per second',
                            examples: [1.1],
                          }),
                        ),
                      }),
                    ),
                    cache: Type.Optional(
                      Type.Object({
                        size: Type.Optional(
                          Type.Integer({ description: 'Total cache size', examples: [10000] }),
                        ),
                        inserted: Type.Optional(
                          Type.Integer({
                            description: 'Number of inserted cache entries',
                            examples: [233],
                          }),
                        ),
                        evicted: Type.Optional(
                          Type.Integer({
                            description: 'Number of evicted cache entries',
                            examples: [0],
                          }),
                        ),
                      }),
                    ),
                    iface: Type.Optional(
                      Type.Object(
                        {
                          v4: Type.Optional(
                            Type.Object(
                              {
                                addr: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Primary address',
                                      examples: ['192.168.2.11'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                rx_bytes: Type.Optional(
                                  Type.Object(
                                    {
                                      value: Type.Optional(Type.Number({ examples: [76.46] })),
                                      unit: Type.Optional(Type.String({ examples: ['G'] })),
                                    },
                                    { description: 'Received bytes' },
                                  ),
                                ),
                                tx_bytes: Type.Optional(
                                  Type.Object(
                                    {
                                      value: Type.Optional(Type.Number({ examples: [68.58] })),
                                      unit: Type.Optional(Type.String({ examples: ['G'] })),
                                    },
                                    { description: 'Transmitted bytes' },
                                  ),
                                ),
                                num_addrs: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of addresses on the interface',
                                    examples: [1],
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({
                                    description: 'Interface name',
                                    examples: ['eth0'],
                                  }),
                                ),
                                gw_addr: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Gateway address',
                                      examples: ['192.168.2.1'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              },
                              { description: 'IPv4 interface' },
                            ),
                          ),
                          v6: Type.Optional(
                            Type.Object(
                              {
                                addr: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Primary address',
                                      examples: ['fe80::b0e4:1b1e:7b7d:5855'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                num_addrs: Type.Optional(
                                  Type.Integer({
                                    description: 'Number of addresses on the interface',
                                    examples: [3],
                                  }),
                                ),
                                name: Type.Optional(
                                  Type.String({
                                    description: 'Interface name',
                                    examples: ['eth0'],
                                  }),
                                ),
                                gw_addr: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Gateway address',
                                      examples: ['fe80::b0e4:1b1e:7b7d:1b1e'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              },
                              { description: 'IPv6 interface' },
                            ),
                          ),
                        },
                        { description: 'Default interfaces' },
                      ),
                    ),
                    node_name: Type.Optional(
                      Type.String({ description: "Pi-hole host's name", examples: ['pihole'] }),
                    ),
                    host_model: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'Host model',
                          examples: ['Raspberry Pi 3 Model B Plus Rev 1.3'],
                        }),
                        Type.Null(),
                      ]),
                    ),
                    config: Type.Optional(
                      Type.Object(
                        {
                          dhcp_active: Type.Optional(
                            Type.Boolean({ description: 'DHCP server status', examples: [true] }),
                          ),
                          dhcp_start: Type.Optional(
                            Type.String({
                              description: 'DHCP start address',
                              examples: ['192.168.0.1'],
                            }),
                          ),
                          dhcp_end: Type.Optional(
                            Type.String({
                              description: 'DHCP end address',
                              examples: ['192.168.0.254'],
                            }),
                          ),
                          dhcp_ipv6: Type.Optional(
                            Type.Boolean({
                              description: 'DHCPv6 server status',
                              examples: [false],
                            }),
                          ),
                          dns_domain: Type.Optional(
                            Type.String({ description: 'DNS domain', examples: ['lan'] }),
                          ),
                          dns_port: Type.Optional(
                            Type.Integer({ description: 'DNS port', examples: [53] }),
                          ),
                          dns_num_upstreams: Type.Optional(
                            Type.Integer({
                              description: 'Number of upstream DNS servers',
                              examples: [1],
                            }),
                          ),
                          dns_dnssec: Type.Optional(
                            Type.Boolean({ description: 'DNSSEC status', examples: [true] }),
                          ),
                          dns_revServer_active: Type.Optional(
                            Type.Boolean({
                              description: 'Reverse DNS server status',
                              examples: [false],
                            }),
                          ),
                          privacy_level: Type.Optional(
                            Type.Integer({ description: 'Privacy level', examples: [0] }),
                          ),
                        },
                        { description: 'Pi-hole configuration (excerpt)' },
                      ),
                    ),
                    '%cpu': Type.Optional(Type.Number({ description: 'CPU usage', examples: [0] })),
                    '%mem': Type.Optional(
                      Type.Number({ description: 'Memory usage', examples: [1.5] }),
                    ),
                    pid: Type.Optional(
                      Type.Integer({ description: "FTL's process ID", examples: [1639] }),
                    ),
                    sensors: Type.Optional(
                      Type.Object({
                        cpu_temp: Type.Optional(
                          Type.Union([
                            Type.Number({ description: 'CPU temperature', examples: [45] }),
                            Type.Null(),
                          ]),
                        ),
                        hot_limit: Type.Optional(
                          Type.Number({ description: 'Temperature limit', examples: [80] }),
                        ),
                        unit: Type.Optional(
                          Type.String({ description: 'Temperature unit', examples: ['C'] }),
                        ),
                      }),
                    ),
                  }),
                  Type.Object({
                    system: Type.Optional(
                      Type.Object({
                        uptime: Type.Optional(
                          Type.Integer({
                            description: 'How long the system has been running (seconds)',
                            examples: [67906],
                          }),
                        ),
                        memory: Type.Optional(
                          Type.Object(
                            {
                              ram: Type.Optional(
                                Type.Object(
                                  {
                                    total: Type.Optional(
                                      Type.Integer({
                                        description: 'Total RAM',
                                        examples: [10317877],
                                      }),
                                    ),
                                    free: Type.Optional(
                                      Type.Integer({
                                        description: 'Total free RAM',
                                        examples: [308736],
                                      }),
                                    ),
                                    used: Type.Optional(
                                      Type.Integer({
                                        description: 'Used RAM',
                                        examples: [8920416],
                                      }),
                                    ),
                                    available: Type.Optional(
                                      Type.Integer({
                                        description: 'Total available RAM',
                                        examples: [972304],
                                      }),
                                    ),
                                    '%used': Type.Optional(
                                      Type.Number({
                                        description: 'Used RAM in percent',
                                        examples: [26.854],
                                      }),
                                    ),
                                  },
                                  { description: 'RAM' },
                                ),
                              ),
                              swap: Type.Optional(
                                Type.Object(
                                  {
                                    total: Type.Optional(
                                      Type.Integer({
                                        description: 'Total swap',
                                        examples: [10317877],
                                      }),
                                    ),
                                    used: Type.Optional(
                                      Type.Integer({
                                        description: 'Used swap',
                                        examples: [8920416],
                                      }),
                                    ),
                                    free: Type.Optional(
                                      Type.Integer({
                                        description: 'Total free swap memory',
                                        examples: [308736],
                                      }),
                                    ),
                                    '%used': Type.Optional(
                                      Type.Number({
                                        description: 'Used swap in percent',
                                        examples: [1.67],
                                      }),
                                    ),
                                  },
                                  { description: 'swap memory' },
                                ),
                              ),
                            },
                            { description: 'Memory info given in kilobytes' },
                          ),
                        ),
                        procs: Type.Optional(
                          Type.Integer({
                            description: 'Number of current processes',
                            examples: [1452],
                          }),
                        ),
                        cpu: Type.Optional(
                          Type.Object(
                            {
                              nprocs: Type.Optional(
                                Type.Integer({
                                  description: 'Number of available processors',
                                  examples: [8],
                                }),
                              ),
                              '%cpu': Type.Optional(
                                Type.Number({
                                  description:
                                    'Total CPU usage in percent (may be higher than 100% on multi-core systems and negative if the value cannot be computed)',
                                  examples: [0],
                                }),
                              ),
                              load: Type.Optional(
                                Type.Object(
                                  {
                                    raw: Type.Optional(
                                      Type.Array(Type.Number(), {
                                        description: 'raw values',
                                        examples: [[0.58, 0.65, 0.67]],
                                      }),
                                    ),
                                    percent: Type.Optional(
                                      Type.Array(Type.Number(), {
                                        description: 'raw values',
                                        examples: [[7.25, 8.125, 8.375]],
                                      }),
                                    ),
                                  },
                                  { description: '1, 5, and 15 minute load averages' },
                                ),
                              ),
                            },
                            { description: 'CPU info' },
                          ),
                        ),
                        ftl: Type.Optional(
                          Type.Object(
                            {
                              '%mem': Type.Optional(
                                Type.Number({
                                  description: 'Percentage of total RAM memory used by FTL',
                                  examples: [0.1],
                                }),
                              ),
                              '%cpu': Type.Optional(
                                Type.Number({
                                  description: 'Percentage of total CPU used by FTL',
                                  examples: [1.2],
                                }),
                              ),
                            },
                            { description: 'FTL process info' },
                          ),
                        ),
                      }),
                    ),
                  }),
                  Type.Object({
                    version: Type.Optional(
                      Type.Object({
                        core: Type.Optional(
                          Type.Object({
                            local: Type.Optional(
                              Type.Object({
                                branch: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Local Pi-hole Core branch',
                                      examples: ['development'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                version: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Local Pi-hole Core version',
                                      examples: ['v6.1'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                hash: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Local Pi-hole Core hash',
                                      examples: ['955e36a9'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              }),
                            ),
                            remote: Type.Optional(
                              Type.Object({
                                version: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Remote (Github) Pi-hole Core version (null if on custom branch)',
                                      examples: ['v6.1'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                hash: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Remote (Github) Pi-hole Core hash',
                                      examples: ['955e36a9'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              }),
                            ),
                          }),
                        ),
                        web: Type.Optional(
                          Type.Object({
                            local: Type.Optional(
                              Type.Object({
                                branch: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Local Pi-hole Web branch',
                                      examples: ['devel'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                version: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Local Pi-hole Web version',
                                      examples: ['v6.1'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                hash: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Local Pi-hole Web hash',
                                      examples: ['f69f7e88'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              }),
                            ),
                            remote: Type.Optional(
                              Type.Object({
                                version: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Remote (Github) Pi-hole Web version (null if on custom branch)',
                                      examples: ['v6.1'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                hash: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Remote (Github) Pi-hole Web hash',
                                      examples: ['f69f7e88'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              }),
                            ),
                          }),
                        ),
                        ftl: Type.Optional(
                          Type.Object({
                            local: Type.Optional(
                              Type.Object({
                                branch: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Local Pi-hole FTL branch',
                                      examples: ['development'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                version: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Local Pi-hole FTL version',
                                      examples: ['v6.1'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                hash: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Local Pi-hole FTL hash',
                                      examples: ['64441ed6-dirty'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                date: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Build time of your local Pi-hole FTL',
                                      examples: ['2023-01-09 20:25:24 +0100'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              }),
                            ),
                            remote: Type.Optional(
                              Type.Object({
                                version: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description:
                                        'Remote (Github) Pi-hole FTL version (null if on custom branch)',
                                      examples: ['v6.1'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                hash: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'Remote (Github) Pi-hole FTL hash',
                                      examples: ['64441ed6'],
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              }),
                            ),
                          }),
                        ),
                        docker: Type.Optional(
                          Type.Object({
                            local: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description:
                                    'Local Pi-hole Docker image version (`null` if not running in Docker)',
                                  examples: ['v6.1'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            remote: Type.Optional(
                              Type.Union([
                                Type.String({
                                  description:
                                    'Remote (Docker Hub) Pi-hole Docker image version (`null` if not running in Docker)',
                                  examples: ['v6.1'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                          }),
                        ),
                      }),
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
                  Type.Object(
                    {
                      error: Type.Optional(
                        Type.Object({
                          key: Type.Optional(
                            Type.String({
                              description: 'Machine-readable error type',
                              examples: ['unauthorized'],
                            }),
                          ),
                          message: Type.Optional(
                            Type.String({
                              description: 'Human-readable error message',
                              examples: ['Unauthorized'],
                            }),
                          ),
                          hint: Type.Optional(
                            Type.Union([
                              Type.String({
                                description: 'No additional data available',
                                examples: [null],
                              }),
                              Type.Null(),
                            ]),
                          ),
                        }),
                      ),
                    },
                    { description: 'Authentication required' },
                  ),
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
        full: Type.Optional(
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
